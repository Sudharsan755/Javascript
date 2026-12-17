
const sequelize = require('../config/database');
const { Product, Order, User, OrderItem } = require('../models');

// POST /orders
// Customer checkout with multiple products
const createOrder = async (req, res, next) => {
    let t;

    try {
        // 1. Start database transaction
        t = await sequelize.transaction();

        // 2. Check customer role
        if (!req.user || req.user.role !== 'user') {
            await t.rollback();

            return res.status(403).json({
                message: 'Only customers can place orders'
            });
        }

        const { items } = req.body;

        // 3. Validate cart
        if (!Array.isArray(items) || items.length === 0) {
            await t.rollback();

            return res.status(400).json({
                message: 'Cart must contain at least one product'
            });
        }

        const productIds = new Set();

        // 4. Validate product IDs and quantities
        for (const item of items) {
            const productId = Number(item.productId);
            const quantity = Number(item.quantity);

            if (
                !Number.isInteger(productId) ||
                productId < 1 ||
                !Number.isInteger(quantity) ||
                quantity < 1
            ) {
                await t.rollback();

                return res.status(400).json({
                    message: 'Valid product IDs and quantities are required'
                });
            }

            if (productIds.has(productId)) {
                await t.rollback();

                return res.status(400).json({
                    message: 'Duplicate products are not allowed'
                });
            }

            productIds.add(productId);
        }

        let totalPrice = 0;
        const orderItems = [];

        // 5. Check products and available stock
        for (const item of items) {
            const productId = Number(item.productId);
            const quantity = Number(item.quantity);

            const product = await Product.findByPk(productId, {
                transaction: t,
                lock: t.LOCK.UPDATE
            });

            if (!product) {
                await t.rollback();

                return res.status(404).json({
                    message: `Product ${productId} not found`
                });
            }

            if (product.available === false) {
                await t.rollback();

                return res.status(400).json({
                    message: `${product.name} is not available`
                });
            }

            if (product.quantity < quantity) {
                await t.rollback();

                return res.status(400).json({
                    message: `Not enough stock for ${product.name}`
                });
            }

            // 6. Calculate price using database price
            const unitPrice = Number(product.price);
            const lineTotal = unitPrice * quantity;

            totalPrice += lineTotal;

            // 7. Reduce product stock
            product.quantity -= quantity;

            await product.save({
                transaction: t
            });

            orderItems.push({
                productid: product.productid,
                quantity,
                unitPrice,
                lineTotal
            });
        }

        // 8. Create one order
        const order = await Order.create({
            totalPrice,
            status: 'Placed',
            userId: req.user.userId
        }, {
            transaction: t
        });

        // 9. Save multiple order items
        const itemsToSave = orderItems.map(item => ({
            ...item,
            orderId: order.orderId
        }));

        await OrderItem.bulkCreate(itemsToSave, {
            transaction: t
        });

        // 10. Save all database changes
        await t.commit();

        return res.status(201).json({
            message: 'Order placed successfully',
            order,
            items: itemsToSave
        });

    } catch (error) {

        // 11. Rollback if any error occurs
        if (t && !t.finished) {
            await t.rollback();
        }

        next(error);
    }
};

// GET /orders/my
// Customer views their own orders
const getMyOrders = async (req, res, next) => {
    try {
        const orders = await Order.findAll({
            where: {
                userId: req.user.userId
            },
            include: [{
                model: OrderItem,
                include: [{
                    model: Product,
                    attributes: ['name', 'price']
                }]
            }],
            order: [['createdAt', 'DESC']]
        });

        return res.status(200).json(orders);

    } catch (error) {
        next(error);
    }
};

// GET /orders
// Admin views all customer orders
const getAllOrders = async (req, res, next) => {
    try {
        const orders = await Order.findAll({
            include: [
                {
                    model: User,
                    attributes: ['name', 'email']
                },
                {
                    model: OrderItem,
                    include: [{
                        model: Product,
                        attributes: ['name', 'price']
                    }]
                }
            ],
            order: [['createdAt', 'DESC']]
        });

        return res.status(200).json(orders);

    } catch (error) {
        next(error);
    }
};

module.exports = {
    createOrder,
    getMyOrders,
    getAllOrders
};
