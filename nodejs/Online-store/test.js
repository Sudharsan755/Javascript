const sequelize= require('./config/database');
const Product=require('./models/Product');
async function createProduct()
{
    try{
        await sequelize.authenticate();//check database connection
        /*const product= await Product.bulkCreate(
            [{
                name:'Laptop',
                price: 55000,
                quantity: 10,
                description: 'HP',
                available: true
            },{
                name:'Mobile',
                price: 45000,
                quantity: 10,
                description: 'Realme',
                available: true
            },{
                name:'TV',
                price: 35000,
                quantity: 10,
                description: 'Samsung',
                available: true
            }]
        );
*/
        // bulk one run run or else it create duplicated entries when you run file again
        //to over come it findOrCreate() is used
        console.log('Product created successfully');
        console.log(product.map(p=>p.toJSON()));
        console.log('All products');
        const allproducts= await Product.findAll();
        console.log(allproducts.map(all=>all.toJSON()));
        const findoneproduct=await Product.findOne({
            where:{
                name:'TV'
            }
        });
        console.log("FInd oneproduct:  ");
        console.log(findoneproduct?.toJSON());

        console.log("find Porduct by Id:  ");
        const pkproduct=await Product.findByPk(1);
        console.log(pkproduct.toJSON());
        
        console.log("update query");
        const update=await Product.update(
            {quantity:20},
            {
                where:{name:'TV'}
            });
        console.log(update[0]);
        const update1=await Product.update(
            {
                price:48000
            },
            {
                where:{name:'Mobile'}
            }
        )
        console.log("save ");
        const productsave=await Product.findByPk(2);
        if(productsave)
        {
            productsave.quantity=20;
            await productsave.save();
            console.log('Product Updated: ',productsave.toJSON());

        }
        else
        {
            console.log('Product not found');
        }
        const deleted = await Product.destroy({
            where: {
                name: 'TV'
            }
        });

        console.log("Deleted rows:", deleted);

    }
    catch(error)
    {
        console.log('Error:',error.message);

    }
    finally
    {
        await sequelize.close();
    }
}
createProduct();