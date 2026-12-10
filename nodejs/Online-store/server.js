const path=require('path');
const sequelize=require('./config/database');
const Product=require('./models/Product');
const express= require('express');

//connecting routes here

const productRoutes = require('./routes/productRoutes');
//this only

const app=express();

//middleware to read JSON request data
app.use(express.json());
//to connect with the frontend we use the below script
app.use(express.static(path.join(__dirname,'public')));
app.use('/products',productRoutes);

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

app.get('/products/:id',async(req,res)=>
{
    try
    {
        const id= req.params.id;
        const product= await Product.findByPk(id);
        if(!product)
        {
            return res.status(404).json({
                message:'Product not found'
            });
        }
        res.status(200).json(product);
    }
    catch(error)
    {
        res.status(500).json({
            message:'Error fetching product',
            error:error.message
        });
    }
});


//post api
app.post('/products',async(req,res)=>{
    try
    {
        const {name,price,quantity,
        description, available}=req.body;
        const product= await Product.create({
            name,price,quantity,description,
            available });
        res.status(201).json({
            message:'Product created successfully',
            product:product
        });
    }
    catch(error)
    {
        res.status(500).json({
            message:'Error creating product',
            error:error.message
        });
    }
});

// PUT - Update product


app.put('/products/:id', async (req, res) => {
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
});


//change only one data is patch


app.patch('/products/:id',async(req,res)=>
{
    try{
        const id=req.params.id;
        const product=await Product.findByPk(id);
        if(!product)
        {
            return res.status(404).json({
                message:'Product not found'
            });
        }
        await product.update(req.body);
        res.status(200).json({
            message:'Product partially updated successfully',
            product:product
        });
    }
    catch(error)
    {
        res.status(500).json({
            message:'Error updating product',
            error: error.message
        });
    }
});
        //delete api 
app.delete('/products/:id',async (req,res)=>{
    try{
        const id=req.params.id;
        const product=await Product.findByPk(id);
        if(!product)
        {
            return res.status(404).json({
                message:'Product not found'
            });
        }
        await product.destroy();
        res.status(200).json({
            message:'Product deleted successfully'
        });
    }
    catch(error)
    {
        res.status(500).json({
            message:'Error deleting product',
            error:error.message
        });
    }
});
async function startServer()
{
    try {
        await sequelize.authenticate();//checks database connection
        console.log('Database connected successfully');
        /*await sequelize.sync();
        console.log('Models synchronized and product table created successfully');*/

        //start server


        app.listen(3000, () => {
            console.log('Server running at http://localhost:3000');
        });

        console.log('After app.listen');
    }
    catch(error){
        console.log('Error:',error.message);
    }
}
startServer();
