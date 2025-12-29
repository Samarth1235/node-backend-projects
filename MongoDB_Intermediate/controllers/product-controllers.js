const Product = require('../models/Product');

const getProductStats = async(req,res)=> {

    try{

        const result = await Product.aggregate([
            {
                $match:{
                    inStock : true,
                    price :{
                        $gte : 25000
                    }
                }
            },
            //stage2 : group doc 

            {
                $group : {
                    _id : "$catrgory",
                    avgPrice : {
                        $avg : "$price"
                    },
                    count: {$sum : 1 }
                },
               
                

            }


        ]);

        res.status(200).json({
            success : true , 
            data : result 
        })
        


    }catch(e){
        console.log(e);
        res.status(500).json({
            success : false, 
            message : "some error"
        })
    }
}

const getProductAnalysis = async(req,res)=>{
    try{
        const result = await Product.aggregate([
            {
                $match : {
                    catrgory : "Electronics"
                }
            },
            {
                $group : {
                    _id : null ,
                    totalRevenue :{ $sum : "$price"} ,
                    averagePrice : { $avg : "$price"} , 
                    maxProductPrice : {$max : "$price"} , 
                    minProductPrice : {$min : "$price"}
                }
            }
        ])

        res.status(200).json({
            success : true , 
            data : result 
        })

    }catch(e){
        console.log(e);
        res.status(500).json({
            success : false, 
            message : "some error"
        })
    }
}

const insertSampleProducts = async(req,res)=>{
    try{
        const sampleProducts = [
        {
        name: "Apple iPhone 15",
        catrgory: "Electronics",
        price: 79999,
        inStock: true,
        tags: ["smartphone", "apple", "ios", "mobile"]
    },
    {
        name: "Samsung Galaxy S23",
        catrgory: "Electronics",
        price: 69999,
        inStock: true,
        tags: ["smartphone", "samsung", "android", "mobile"]
    },
    {
        name: "Nike Air Max 270",
        catrgory: "Footwear",
        price: 12999,
        inStock: true,
        tags: ["shoes", "nike", "sportswear", "running"]
    },
    {
        name: "Levi's 501 Jeans",
        catrgory: "Clothing",
        price: 3999,
        inStock: false,
        tags: ["jeans", "denim", "fashion", "men"]
    },
    {
        name: "Sony WH-1000XM5",
        catrgory: "Electronics",
        price: 24999,
        inStock: true,
        tags: ["headphones", "sony", "wireless", "audio"]
    },
    {
        name: "The Alchemist",
        catrgory: "Books",
        price: 499,
        inStock: true,
        tags: ["book", "fiction", "literature", "bestseller"]
    },
    {
        name: "Adidas Ultraboost 22",
        catrgory: "Footwear",
        price: 15999,
        inStock: false,
        tags: ["shoes", "adidas", "running", "sportswear"]
    }
        ];

        const result = await Product.insertMany(sampleProducts);
        res.status(201).json({
            success : true , 
            data : `Inserted ${result.length} sample products `
        })
    }   
    catch(e){
        console.log(e);
        res.status(500).json({
            success : false, 
            message : "some error"
        })
    }
}

module.exports = {insertSampleProducts , getProductStats , getProductAnalysis} ; 