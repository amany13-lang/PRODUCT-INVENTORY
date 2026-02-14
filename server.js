const express = require('express');
const mongoose = require('mongoose');
const app = express();
app.use(express.json());
mongoose.connect("mongodb://127.0.0.1:27017/product_inventory")
.then(()=>console.log("mongoDB connected"))
.catch(err => console.log(err));

// product
const productSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    category:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
 }, {timestamps:true});

   const Product = mongoose.model("Product", productSchema);


    app.post("/api/products",async(req,res)=>{
        try{
          const product = await Product.create(req.body);
            res.status(201).json(product);
      } catch (err) {
           res.status(400).json({ message: err.message });
      }
    });

    app.get("/api/products", async (req, res) => {
    try {
        const products = await Product.find(req.query);
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});
const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
