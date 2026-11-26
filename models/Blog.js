// const { type } = require('@testing-library/user-event/dist/type');
const mongoose = require('mongoose');
// const { unique } = require('next/dist/build/utils');
const {ObjectId} = mongoose.Schema.Types

const { Schema } = mongoose;

const BlogSchema = new Schema({
   title:{
    type: String, 
    required: true,
    unique: false
   },
   content:{
    type: String, 
    required: true,
    unique: false
   },

   photo:{
type: String,
required: true
   },
   category:{
      type: String,
      required: true,
      unique: false
   },
   // postedBy:{type:  ObjectId ,ref:"User"}

},{timestamps: true});
const Blog = mongoose.model('Blog', BlogSchema);
module.exports = Blog;