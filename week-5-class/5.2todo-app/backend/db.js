const mongoose = require("mongoose");

mongoose.connect("mongodb+srv://devikajoshi2923_db_user:Ob8RXXhXVjh5MC68@todo.ailopxs.mongodb.net/todo")

const todoSchema = new mongoose.Schema({
    title: String,
    description: String,
    completed: Boolean
})

const todo = mongoose.model("Todo", todoSchema); 
module.exports = {
    todo
} 