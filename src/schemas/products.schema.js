import { Schema,model } from "mongoose";

const productsSchema = new Schema({
    title:{
        type:String,
        required:true,
    },
    sub_title:{
        type:String
    },
    price:{
        type:Number,
        required:true
    },
    description:{
        type:String
    },
    category_id:{
        type:Number,
        required:true
    }
},{
    versionKey:false,
    timestamps:true
})


export default model("Products", productsSchema)