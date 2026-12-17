const { Op } = require('sequelize');
const Product = require('../models/Product');
const {OrderItem} =require('../models');

// GET ALL PRODUCTS
// Supports search, price filter and pagination
const getallproducts = async (req, res, next) => {
    try {
        const {
            name,
            minPrice,
            maxPrice,
            availableOnly,
            page = 1,
            limit = 10
        } = req.query;

        const pageNumber = Number(page);
        const pageSize = Number(limit);

        // Validate pagination
        if (!Number.isInteger(pageNumber) || pageNumber < 1) {
            return res.status(400).json({
                message: 'Page must be a positive integer'
            });
        }

        if (!Number.isInteger(pageSize) ||
            pageSize < 1 || pageSize > 100) {
            return res.status(400).json({
                message: 'Limit must be between 1 and 100'
            });
    }

        // Build search and price conditions
    const where = {};

    if (name && name.trim()) {
        where.name = {
            [Op.iLike]: `%${name.trim()}%`
        };
    }

    if (minPrice !== undefined) {
        const min = Number(minPrice);

        if (!Number.isFinite(min) || min < 0) {
            return res.status(400).json({
                message: 'Minimum price must be valid'
            });
        }

        where.price = {
            ...where.price,
            [Op.gte]: min
        };
    }

    if (maxPrice !== undefined) {
        const max = Number(maxPrice);

        if (!Number.isFinite(max) || max < 0) {
            return res.status(400).json({
                message: 'Maximum price must be valid'
            });
        }

        where.price = {
            ...where.price,
            [Op.lte]: max
        };
    }

        // Check price range
    if (
        where.price &&
        where.price[Op.gte] !== undefined &&
        where.price[Op.lte] !== undefined &&
        where.price[Op.gte] > where.price[Op.lte]
    ) {
        return res.status(400).json({
            message: 'Minimum price cannot exceed maximum price'
        });
    }

    const offset = (pageNumber - 1) * pageSize;
    // Show only available products for customers
    if (availableOnly === 'true') {
        where.available = true;
        where.quantity = {
            [Op.gt]: 0
        };
    }
        // Fetch products with pagination
    const result = await Product.findAndCountAll({
        where,
        limit: pageSize,
        offset,
        order: [
            ['createdAt', 'DESC'],
            ['productid', 'ASC']
        ]
    });

    const totalProductCount = await Product.count();
    const availableProductCount= await Product.count({
        where:{available:true}
    });
    const unavailableProductCount = totalProductCount - availableProductCount;
    const totalPages=Math.ceil(result.count/pageSize);
    res.status(200).json({
        totalProducts:result.count,
        totalPages,
        currentPage:pageNumber,
        pageSize,
        products:result.rows,
        statistics:{
            totalProducts:totalProductCount,
            availableProducts:availableProductCount,
            unavailableProducts:unavailableProductCount
        }
    });

} catch (error) {
    next(error);
}
};

// CREATE PRODUCT
const createProduct = async (req, res) => {
    try {
        const {
            name,
            price,
            quantity,
            description,
            available
        } = req.body;

        if (typeof name !== 'string' || !name.trim()) {
            return res.status(400).json({
                message: 'Product name is required'
            });
        }

        if (
            price === undefined ||
            price === null ||
            price === '' ||
            !Number.isFinite(Number(price)) ||
            Number(price) <= 0
        ) {
            return res.status(400).json({
                message: 'Price must be valid'
            });
        }

        if (
            quantity === undefined ||
            quantity === null ||
            quantity === '' ||
            !Number.isInteger(Number(quantity)) ||
            Number(quantity) < 0
        ) {
            return res.status(400).json({
                message: 'Quantity must be a non-negative integer'
            });
        }

        if (
            available !== undefined &&
            typeof available !== 'boolean'
        ) {
            return res.status(400).json({
                message: 'Available must be true or false'
            });
        }

        const product = await Product.create({
            name: name.trim(),
            price: Number(price),
            quantity: Number(quantity),
            description,
            available: available === undefined ? true : available
        });

        res.status(201).json({
            message: 'Product created successfully',
            product
        });

    } catch (error) {
        res.status(500).json({
            message: 'Error creating product',
            error: error.message
        });
    }
};


// GET PRODUCT BY ID
const getProductById = async (req, res, next) => {
    try {
        const product = await Product.findByPk(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        res.status(200).json(product);

    } catch (error) {
        next(error);
    }
};


// UPDATE PRODUCT
const updateProduct = async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        const data = { ...req.body };

        const allowedFields = [
            'name', 'price', 'quantity',
            'description', 'available'
        ];

        if (!data || Object.keys(data).length === 0) {
            return res.status(400).json({
                message: 'Please provide fields to update'
            });
        }

        const invalidFields = Object.keys(data).filter(
            field => !allowedFields.includes(field)
        );

        if (invalidFields.length > 0) {
            return res.status(400).json({
                message: 'Invalid fields provided',
                invalidFields
            });
        }

        if ('name' in data) {
            if (typeof data.name !== 'string' || !data.name.trim()) {
                return res.status(400).json({
                    message: 'Name must be valid text'
                });
            }

            data.name = data.name.trim();
        }

        if ('price' in data) {
            if (
                data.price === '' ||
                data.price === null ||
                !Number.isFinite(Number(data.price)) ||
                Number(data.price) <= 0
            ) {
                return res.status(400).json({
                    message: 'Price must be valid'
                });
            }

            data.price = Number(data.price);
        }

        if ('quantity' in data) {
            if (
                data.quantity === '' ||
                data.quantity === null ||
                !Number.isInteger(Number(data.quantity)) ||
                Number(data.quantity) < 0
            ) {
                return res.status(400).json({
                    message: 'Quantity must be a non-negative integer'
                });
            }

            data.quantity = Number(data.quantity);
        }

        if (
            'available' in data &&
            typeof data.available !== 'boolean'
        ) {
            return res.status(400).json({
                message: 'Available must be true or false'
            });
        }

        await product.update(data);

        res.status(200).json({
            message: 'Product updated successfully',
            product
        });

    } catch (error) {
        res.status(500).json({
            message: 'Error updating product',
            error: error.message
        });
    }
};


// DELETE PRODUCT
const deleteProduct = async (req, res, next) => {
    try {
        const product = await Product.findByPk(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }
        // Check whether product exists in order history
        const orderItem = await OrderItem.findOne({
            where: {
                productid: product.productid
            }
        });

        if (orderItem) {
            return res.status(400).json({
                message: 'Product already has order history. Update its availability instead.'
            });
        }
        await product.destroy();

        res.status(200).json({
            message: 'Product deleted successfully'
        });

    } catch (error) {
        next(error);
    }
};


module.exports = {
    getallproducts,
    getPaginatedProducts: getallproducts,
    searchProducts: getallproducts,
    filterProducts: getallproducts,
    createProduct,
    getProductById,
    updateProduct,
    deleteProduct
};
