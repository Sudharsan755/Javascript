require('dotenv').config();
const bcrypt = require ('bcryptjs');
const sequelize = require('./config/database');
const User= require('./models/User');
async function seed()
{
    try{
        await sequelize.sync();
        const [admin,created]=await User.findOrCreate({
            where:{email:'admin@gmail.com'},
            defaults:{
                name:'Admin',
                password:await bcrypt.hash('admin123',10),
                role:'admin'
            }
        });
        console.log(created?'Admin created ':'Admin already exists');
        process.exit(0);
    }
    catch(error)
    {
        console.error('seed failed: ',error.message);
        process.exit(1);
    }

}
seed();