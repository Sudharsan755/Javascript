const {Op}=require('sequelize');
//Op provides query operators like Op.ilike,Op.eg,Op.gt,Op.lt,
const Product=require('../models/Product');

const getallproducts=async(req,res,next)=>{
    try
    {
        const products= await Product.findAll();
        //findByPk(),findOne(),findAll(),findAndCountAll(),count()
        res.status(200).json(products);//json,status,render,send(plain text)
    }
    catch(error)
    {
        next(error);
       /* res.status(500).json({
            message:'Error fetching products',
            error:error.message
        });*/
    }
};

const createProduct=async(req,res)=>{
    try{
        const{name,price,quantity,description,available}=req.body;
        //validation
        if(typeof name !== 'string' || !name.trim())
        {
            return res.status(400).json({
                message:'Product name is required'
            });
        }
        if(price===undefined || price ===null || price ===''
            || !Number.isFinite(Number(price))|| Number(price)<0)
        {
            return rs.status(400).json({
                message:'Price must be valid'
            });
        }
        if(quantity === undefined || quantity === null || 
            quantity ==='' || !Number.isInteger(Number(quantity))||
            Number(quantity)<0)
        {
            return res.status(400).json({
                message:'Quantity must be a non-negative integer'
            });
        }
        if(available !== undefined && typeof available !== 'boolean')
        {
            return res.status(400).json({
                message:'True or False'
            });
        }
        const product = await Product.create({
            name:name.trim(),
            price:Number(price),
            quantity:Number(quantity),
            description,
            available: available=== undefined ? true:available
        });
        res.status(201).json({
            message: 'Product created successfully',
            product 
        });
    }
    catch(error)
    {
        res.status(500).json({
            message:'Error creating product',
            error:error.message
        });
    }
};

const updateProduct= async (req,res)=>{
    try{
        const{id}=req.params;
        const data=req.body;
        //find product
        const product = await Product.findByPk(id);
        if(!product){
            return res.status(404).json({
                message:'Product not found'
            });
        }
        //check whether request body is empty
        if(!data || Object.keys(data).length===0)
        {
            return res.status(400).json({
                message:'Please give feilds to update'
            });
        }
        //allow only these fields
        const allowedFields=[
            'name','price', 'quantity','description','available'
        ];
        //reject unknown fields
        const invalidFields=Object.keys(data).filter(
            field=>!allowedFields.includes(field)
        );
        if(invalidFields.length >0)
        {
            return res.status(400).json({
                message:'Invalid fields provided',
                invalidFields
            });
        }
        if('name' in data)
        {
            if(typeof data.name !== 'string' || !data.name.trim())
            {
                return res.status(400).json({
                    message:'Name must be valid text'
                });
            }
            data.name = data.name.trim();
        }
        if('price' in data)
        {
            if(data.price ==='' ||
                data.price === null ||
                !Number.isFinite(Number(data.price)) ||
                Number(data.price)<0)
            {
                return res.status(400).json({
                    message:'price must be valid '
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

        // Validate available if provided
        if (
            'available' in data &&
            typeof data.available !== 'boolean'
        ) {
            return res.status(400).json({
                message: 'Available must be true or false'
            });
        }

        // Update only the submitted fields
        await product.update(data);

        res.status(200).json({
            message: 'Product updated successfully',
            product
        });
    }
    catch (error) {
        res.status(500).json({
            message: 'Error updating product',
            error: error.message
        });
    }
}

// full update we user replace product

const replaceProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, price, quantity, description, available } = req.body;

        // Check whether the product exists
        const product = await Product.findByPk(id);

        if (!product) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        // Validate name
        if (typeof name !== 'string' || !name.trim()) {
            return res.status(400).json({
                message: 'Product name is required'
            });
        }

        // Validate price
        if (
            price === undefined ||
            price === null ||
            price === '' ||
            !Number.isFinite(Number(price)) ||
            Number(price) < 0
        ) {
            return res.status(400).json({
                message: 'Price must be a valid non-negative number'
            });
        }

        // Validate quantity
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

        // Validate description (optional)
        if (
            description !== undefined &&
            description !== null &&
            typeof description !== 'string'
        ) {
            return res.status(400).json({
                message: 'Description must be text'
            });
        }

        // Validate availability
        if (typeof available !== 'boolean') {
            return res.status(400).json({
                message: 'Available must be true or false'
            });
        }

        // Replace the product fields
        await product.update({
            name: name.trim(),
            price: Number(price),
            quantity: Number(quantity),
            description: description ?? null,
            available: available
        });

        res.status(200).json({
            message: 'Product replaced successfully',
            product
        });
    }
    catch (error) {
        res.status(500).json({
            message: 'Error replacing product',
            error: error.message
        });
    }
};

const searchProducts= async(req,res)=>{
    try{
        const name= req.query.name;
        if(!name||!name.trim())
        {
            return res.status(400).json({
                message:'Please provide a product name to search'
            });
        }
        const products = await Product.findAll({
            where:{
                name:{
                    [Op.iLike]:`%${name.trim()}%`
                }
            }
        });
        res.status(200).json(products);
    }
    catch(error)
    {
        res.status(500).json({
            message:'Error searching products',
            error:error.message
        });
    }
};

const filterProducts=async (req,res)=>{
    try{
        const {minPrice, maxPrice,available}=req.query;
        const where={};
        //filter by min price
        if(minPrice !== undefined)
        {
            const min=Number(minPrice);
            if(!Number.isFinite(min)|| min<0)
            {
                return res.status(400).json({
                    message:"min price must be valid"
                });
            }
            where.price={
                ...where.price,
                [Op.gte]:min
            };
        }
        if(maxPrice !== undefined)
        {
            const max= Number(maxPrice);
            if(!Number.isFinite(max) || max<0)
            {
                return res.status(400).json({
                    message:'max price must be valid'
                });
            }
            where.price={...where.price,
                [Op.lte]:max};
            }
            //check minimum and maximum price
            if(where.price &&
                where.price[Op.gte] !== undefined &&
                where.price[Op.lte] !== undefined &&
                where.price[Op.gte] > where.price[Op.lte])
            {
                return res.status(400).json({
                    message:'Min price cannot be grater than max price'
                });
            }
            //filter by availability
            if(available !== undefined)
            {
                if(available !== 'true' && available !== 'false')
                {
                    return res.status(400).json({
                        message:'Available must be true or false'
                    });
                }
                where.available ==='true';
                const products=await Product.findAll({
                    where:where
                });
                res.status(200).json(products);
            }
        }
        catch(error)
        {
            res.status(500).json({
                message:'Error filtering products',
                error:error.message
            });
        }
    };
    const sortProducts=async(req,res)=>{
        try
        {
            const{by,direction='ASC'}=req.query;
            const allowedColumns=
            ['name','price','quantity','createdAt'];
            if(!by || !allowedColumns.includes(by))
            {
                return res.status(400).json({
                    message:'Invalid sort column',
                    allowedColumns
                });
            }
            //validate sorting direction
            const sortDirection=direction.toUpperCase();
            if(!['ASC','DESC'].includes(sortDirection))
            {
                return res.status(400).json({
                    message:'Direction must be ASC or DESC'
                });
            }
            //retrieve sorted products
            const products = await Product.findAll({
                order:[
                    [by,sortDirection],
                    ['productid','ASC']
                ]
            });
            res.status(200).json(products);
        }
        catch(error)
        {
            res.status(500).json({
                message:'Error sorting products',
                error:error.message
            });
        }
    };
    const getPaginatedProducts= async (req,res)=>{
        try{
            //get page and limit form query parameters
            const {page=1,limit=5}=req.query;
            //convert strings into numbers
            const pageNumber=Number(page);
            const pageSize=Number(limit);

            if(!Number.isInteger(pageNumber)|| pageNumber<1)
            {
                return res.status(400).json({
                    message:'Page must be a positive integer'
                });
            }
            if(!Number.isInteger(pageSize)|| pageSize<1 || pageSize>100)
            {
                return res.status(400).json({
                    message:'Limit must be between 1 and 100'
                });
            }

            //calc offset
            const offset=(pageNumber-1)*pageSize;
            //fetch paginated products
            const result = await Product.findAndCountAll({
                limit:pageSize,
                offset:offset,
                order:[['createdAt','DESC'],
                ['productid','ASC']]
            });

            //calc total pages
            const totalPages=Math.ceil(result.count/pageSize);
            res.status(200).json({
                totalProducts:result.count,
                totalPages:totalPages,
                currentPage:pageNumber,
                pageSize:pageSize,
                products:result.rows
            });
        }
        catch(error)
        {
            res.status(500).json({
                message:'Error fetching paginated products',
                error:error.message
            });
        }
    };
    module.exports={
        getallproducts,
        searchProducts,
        filterProducts,
        sortProducts,
        getPaginatedProducts,
        updateProduct,
        createProduct,
        replaceProduct
    };