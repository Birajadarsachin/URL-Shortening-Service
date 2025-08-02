require('dotenv').config();
const express = require("express");
const urlRoute = require ('./routes/url');
const { connectToMongoDB }= require('./connect');
const URL = require ('./models/url');
const app= express();
const PORT=8001;

connectToMongoDB('MONGO_URL')
.then(()=>console.log('mongodb is connected'));

app.use(express.json);


app.use('/url',urlRoute);
app.get('/:shortId',async (req, res)=>{
    const shortId=req.params.shortId;  
    const entry = await URL.findOneAndUpdate({shortId},{$push:{
        visitHistory:[{timestamp: Date.now()}],
    }});

    res.redirect(entry.redirectUrl)
});

app.listen(PORT, ()=>console.log(`server started at PORT: ${PORT}`));
