import mongoose from "mongoose";

const todoSchema = new mongoose.Schema({
    title:{
        type:String,
        require : true
    },
    isCompleted :{
        type:Boolean,
        default:false
    }
}, {timestamps:true})


const Todo = mongoose.models.users || mongoose.model("todos", todoSchema);

export default Todo;
