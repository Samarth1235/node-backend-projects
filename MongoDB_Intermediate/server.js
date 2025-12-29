require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const productRoutes = require("./routes/product-routes");

const app = express();
const PORT = process.env.PORT || 3000;

//connect to db
mongoose.connect(process.env.MONGO_URI).then(()=>console.log("mongodb connected successfully"))
.catch((e) => console.log(e));

//middleware
app.use(express.json());

app.use('/products' , productRoutes);

app.listen(process.env.PORT , ()=>{
    console.log(`server is now running on port ${PORT}`)
})