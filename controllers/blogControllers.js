const Blogs = require('../models/blog')

const getAllBlogs = async (req, res) => {
    try {
        const blogs = await Blogs.find({})
        res.status(200).json({success: true, blogs})
    } catch (error) {
        res.status(500).json({success: false, error })
    }
}

const getSinglePost = async (req, res) => {
    const {blogId} = req.params
    try {
        const blogs = await Blogs.findById({_id: blogId})
        res.status(200).json({success: true, blogs})
    } catch (error) {
        res.status(500).json({success: false, error})
    }
}

const createBlogPost = async (req, res) => {
    const {title, author, content} = req.body
    if (!title || !author || !content) {
       return res.status(401).json({success: false, error:"please provide correct informations"})
    }
    try {
        const blogs = await Blogs.create(req.body)
        res.status(201).json({success: true, blogs})
    } catch (error) {
        res.status(500).json({success: false, error})
    }
}

const updateBlogPost = async (req, res) => {
    const {blogId} = req.params
    try {
        const blogs = await Blogs.findByIdAndUpdate(
            {_id: blogId}, req.body, {new: true}, {runValidators: true})
            res.status(200).json({success: true, blogs})
    } catch (error) {
        res.status(500).json({success: false, error})
    }
}

const deleteBlogPost = async (req, res) => {
    const {blogId} = req.params
    try {
        const blogs = await Blogs.findByIdAndDelete({_id: blogId})
        res.status(200).json({success: true, blogs: 'blog post deleted successfully'})
    } catch (error) {
        res.status(500).json({success: false, error})
    }
}

module.exports = { getAllBlogs, getSinglePost, createBlogPost, updateBlogPost, deleteBlogPost }