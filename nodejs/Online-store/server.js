const path = require('path');
const express = require('express');
require('dotenv').config();

const sequelize = require('./config/database');
const errorHandler = require('./middleware/errorHandler');

//  Import routes
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');

//Load all models and associations
require('./models');

//Create Express application
const app = express();

// Middleware to read JSON request data
app.use(express.json());

 //Serve frontend files
app.use(express.static(path.join(__dirname, 'public')));

//Connect API routes
app.use('/auth', authRoutes);
app.use('/products', productRoutes);
app.use('/orders', orderRoutes);

app.use((req, res, next) => {
    res.status(404).json({
        message: 'Route not found'
    });
});

app.use(errorHandler);

async function startServer() {
    try {
        // Check database connection
        await sequelize.authenticate();
        console.log('Database connected successfully');

        // Create missing database tables
        await sequelize.sync();
        console.log('All models synchronized successfully');

        //const PORT =process.env.PORT || 3000;
        app.listen(3000, () => {
            console.log('Server running at http://localhost:3000');
        });

    } catch (error) {
        console.error('Server startup failed:', error.message);
        process.exit(1);
    }
}

startServer();


//test route
//we dont use sice index.html will be started
/*app.get('/',(req,res)=>{
    res.send('Online Store API is running');
});*/

//get api to fetch all data at localhost
/*app.get('/products',async (req,res)=>
{
    try
    {
        const products=await Product.findAll();
        res.status(200).json(products);
    }
    catch(error)
    {
        res.status(500).json({
            message:'Error fetching products',
            error:error.message
        });
    }
});*/

//get by id through api

/*app.put('/products/:id', async (req, res) => {
    try {
        const id = req.params.id;

        const product = await Product.findByPk(id);

        if (!product) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        const { name, price, quantity, description, available } = req.body;

        product.name = name;
        product.price = price;
        product.quantity = quantity;
        product.description = description;
        product.available = available;

        await product.save();

        res.status(200).json({
            message: 'Product updated successfully',
            product: product
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error updating product',
            error: error.message
        });
    }
});*/