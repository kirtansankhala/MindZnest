const express = require('express')
const router = express.Router()
const mongoose = require('mongoose')
const Blog = require("../models/Blog")
const multer = require("multer");


const storage = multer.memoryStorage();
const upload = multer({storage});



router.post("/create",  upload.single("photo"), async(req, res)=>{
    try{
        const {title, content, category } = req.body

        const photoBase = req.file ? req.file.buffer.toString("base64") : null 
        console.log(photoBase);
        
        
const newBlog = new Blog ({
    photo: photoBase,
    title,
    content,
    category
})
        await newBlog.save();
        res.status(201).json({message: "post created", post: newBlog});
        console.log(req.user._id);
        
        console.log(newBlog._id)
    //  const user = await User.findById(req.user._id);
    //     if (user) {
    //         user.UserPost.push(newBlog._id);
    //         await user.save();
    //     }
        
    }
    catch(err){
        console.log(err)
        res.status(500).json({message: "post not created"});

    }
})

router.get("/allblogs", (req, res) => {
    Blog.find()
      .then((blogs) => {
        res.json({blogs});
        
      })
      .catch((err) => {
        console.log(err);
      });
  });



  router.get("/:slug", (req, res) => {
    console.log("hello");
    
    Blog.findById(req.headers.id)
      .then((blog) => {
        res.json({blog});
        
      })
      .catch((err) => {
        console.log(err);
      });
  });
module.exports = router
