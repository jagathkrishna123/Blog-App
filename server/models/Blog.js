import mongoose from "mongoose";

// Created a schema
const blogSchema = new mongoose.Schema({
    title: {type: String, required: true},
    subTitle: {type: String},
    description: {type:String, required: true},
    category: {type: String, required: true},
    image: {type: String, required: true},
    isPublished: {type: Boolean, required: true},
},{timestamps: true})

//using the above schema we create a model
//➡️ Create a Mongoose model named
//  "blog" using blogSchema, and store it in a variable called Blog.
const Blog = mongoose.model('blog', blogSchema)

export default Blog




//note:
//we've created a blog model using this we can store the data in the database