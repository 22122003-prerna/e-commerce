const Product = require('../productModel.js/product')
const getProduct = async(req,res)=>{
    try{
        const allProducts = await Product.find()
        console.log("Fetched products:", allProducts);
        if(!allProducts || allProducts.length === 0){
            return res.status(404).json({
                message:"there is no product"
            })
            
        }
        res.status(200).json(allProducts)
    }
    catch(err){
        res.status(500).json({
            success:false,
            message:err.message
        })
    }
}

const createProduct = async(req,res)=>{
    try{
        const {id} = req.params
        const {name, price, description, category} = req.body;
        const newProduct = new Product({name, price, description, category})
        await newProduct.save();
        res.status(200).json(newProduct)
    }
    catch(err){
        res.status(500).json({
            success:false,
            message:err.message
        })
    }
}

const updateProduct = async(req,res)=>{
    try{
        const {id} = req.params
        const {name, price, description, category} = req.body;
        const updateProduct = await Product.findByIdAndUpdate(id, {name, price, description, category},{new:true})
        if(!updateProduct){
            res.status(404).json({
                message:"product is not updated"
            })
        }
        res.status(200).json(updateProduct);
    
    }
    catch(err){
        res.status(500).json({
            success:false,
            message:err.message
        })
    }
}

const deleteProduct = async(req,res)=>{
    try{
        const {id} = req.params
        const deleteProduct = await Product.findByIdAndDelete(id)
        if(!deleteProduct){
            res.status(404).json({
                message:"product is not deleted"
            })
        }
        res.status(200).json(deleteProduct);
    
    }
    catch(err){
        res.status(500).json({
            success:false,
            message:err.message
        })
    }
}

module.exports = {getProduct,createProduct,updateProduct,deleteProduct};