const foodModel=require('../models/food.model')

async function createFood(req,res){
    console.log(req.foodPartner)

    console.log(req.file)

    res.send("Created")
    
}

module.exports={
    createFood
}