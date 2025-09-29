const express = require("express");
const Product = require("../models/Product");
const router = express.Router();



router.post("/products",async(req,res)=>{
    try{
        const{name,price,image} = req.body;
        const product = new Product({name,price,image});
        const savedProduct = await product.save();
        res.status(201).json(savedProduct);

    } catch (err){
       res.status(500).json({msg:err.message});
    }
});

router.get("/products",async(req,res)=>{
    try{
        const products = await Product.find();
        res.json(products);
    }catch (err){
        res.status(500).json({err: err.message});
    }
});

module.exports = router;