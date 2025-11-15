const mongoose = require('mongoose')

const Schema = mongoose.Schema
const taskSchema = new Schema({
    title: {
        type: String,
        required: true,
        unique: true,
    },
    author: {
        type: String,
        required: true,
    },
    content: {
        type: String,
        required: true,
    },
    date: {
        type: Date,
        default: Date.now()
    }
},
{timestamps: true}
)

module.exports = mongoose.model('Blog', taskSchema)