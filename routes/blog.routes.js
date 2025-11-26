const express=require("express")
const router=express.Router()
const Blog=require("../Model/blog")

module.exports=router
//create blog post
router.get("/getblogs",async(req,res)=>{

    let blogs=await Blog.find()
    res.json({
        success:true,
        blogs:blogs
    })
})

router.post("/createblog",async(req,res)=>{
    let {title,content,author}=req.body
    let newBlog=await Blog.create({
        title:title,
        content:content,    
        author:author
    })
    res.json({
        success:true,
        blog:newBlog
    })
})