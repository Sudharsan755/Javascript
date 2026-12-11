const express= require('express');
const session= require('express-session');
const app= express();
app.use(express.json());
app.use(session({
    secret:'mySessionSecret',
    resave:false,
    saveUninitialized:false,
    cookie:{
        maxAge:60000
    }
}));
const users=[
    {
        id:1,
        username:'admin',
        password:'admin123'
    }
];

//Login Api
app.post('/login',(req,res)=>{
    const{username,password}=req.body;
    const user =users.find(u=>
u.username===username && u.password===password);

    if(!user)
    {
        return res.status(401).json({
            message:'invalid username or password'
        });
    }

    //createsession
    req.session.user={
        id:user.id,
        username:user.username
    };

    res.json({
        message:'Login successful',
        user:req.session.user
    });
});
//protected profile API
app.get('/profile', (req,res)=>
{
    if(!req.session.user)
    {
        return res.status(401).json({
            message:'please login first'
        });
    }
    res.json({
        message:'Profile accessed successfully',
        user:req.session.user
    });
});

//logout api

app.post('/logout',(req,res)=>{
    req.session.destroy((err)=>{
        if(err)
        {
            return res.status(500).json({
                message:'logout failed'
            });
        }
        res.clearCookie('connect.sid');
        res.json({
            message:'Logout successful'
        });
    });
});


//start server

app.listen(3000,()=>{
    console.log("seesion is running in localhost:3000");
});