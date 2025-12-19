//build a server
const express=require("express");
const app=express();
const port=3000;
const cors=require('cors')
app.use(cors());
app.listen(port,()=>{
    console.log("the server is running on  ${port}")})


//db
let products=[{
    id:1,
    title:"Premium bag",
    price:90000,
    image:"https://res.cloudinary.com/dhdepk5ib/image/upload/v1757696461/samples/ecommerce/leather-bag-gray.jpg"

},{
    id:2,
    title:"luxary chair",
    price:30000,
    image:"https://res.cloudinary.com/dhdepk5ib/image/upload/v1757696469/samples/chair-and-coffee-table.jpg"
},{
     id:3,
    title:"watch",
    price:30000,
    image:"https://res.cloudinary.com/dhdepk5ib/image/upload/v1757696459/samples/ecommerce/analog-classic.jpg"
}]

//route
app.get('/products',cors(),(req,res)=>{
    res.json(
        {
            products 
        }
    )
})