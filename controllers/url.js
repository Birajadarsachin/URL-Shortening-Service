const shortid= require ('shortid');
const URL= require ('../models/url');



async function handleGenerateShortURL (req, res){

    const body=req.body;
    if(!body.url) return res.status(400).json({erroe:'url is required'});

    const shortID=shortid();

    await URL.create({
        shortId : shortID,
        redirectUrl:body.url,
        visitHistory:[],

    });

    return res.json({ id : shortID});

};

async function handleGetAnalytics (req, res){
    const shortId = req.param.shortID;
    const result = await URL.findOne({shortid});
    return res.json({totalClicks:result.visitHistory.length, analytics: result.visitHistory}) 
}


module.exports={
    handleGenerateShortURL,
    handleGetAnalytics,
}