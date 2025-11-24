import Products from "../schemas/products.schema.js"
import { ApiError } from "../utils/custom-error.js"
import { successRes } from "../utils/success-response.js";
import { errorRes } from "../utils/error-response.js";

class ProductsController {
    async create(req,res){
        try {
            const { title } = req.body
            const existProducts = await Products.findOne({title})
            if(existProducts){
                throw new ApiError("Product title already exists",409)
            }
            const newProduct = await Products.create(req.body)
            return successRes(res, newProduct,201)
        } catch (error) {
            return errorRes(res,error)
        }
    }
    async findAll(req,res){
        try {
            const products = await Products.find()
            return successRes(res,products)
        } catch (error) {
            return errorRes(res,error)
        }
    }
    async findOne(req,res){
        try {
            const product = await Products.findById(req.params?.id)
            if(!product){
                throw new ApiError("Product not found by that id")
            }
            return successRes(res,product)
        } catch (error) {
            return errorRes(res,error)
        }
    }
    async update(req,res){
        try {
            const product = await Products.findById(req.params?.id)
            if(!product){
                throw new ApiError("Product not update by that id")
            }
            const products = await Products.findByIdAndUpdate(req.params?.id,req.body,{new:true})
            return successRes(res,products)
        } catch (error) {
            return errorRes(res,error)
        }
    }
    async delete(req,res){
        try {
            const product = await Products.findById(req.params?.id)
            if(!product){
                throw new ApiError("Product not delete by that id")
            }
            const products = await Products.findByIdAndDelete(req.params.id)
            return successRes(res,{})
        } catch (error) {
            return errorRes(res,error)
        }
    }
}


export default new ProductsController();