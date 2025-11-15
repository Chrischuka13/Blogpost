
const router = require('express').Router()
const { getAllBlogs, getSinglePost, createBlogPost, updateBlogPost, deleteBlogPost } = require('../controllers/blogControllers')

router.route('/').get(getAllBlogs).post(createBlogPost)
router.route('/:blogId').get(getSinglePost).patch(updateBlogPost).delete(deleteBlogPost)

module.exports = router