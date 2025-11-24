import categorySchema from "../schemas/category.schema.js";
import { ApiError } from "../utils/custom-error.js";
import { successRes } from "../utils/success-response.js";
import { errorRes } from "../utils/error-response.js";

class CategorController {
    async create(req, res) {
        try {
            const { name } = req.body;
            const existsCategory = await categorySchema.findOne({ name })
            if (existsCategory) {
                throw new ApiError("Category name already exists", 409);
            }
            const newCategory = await categorySchema.create(req.body)
            return successRes(res, newCategory, 201)
        } catch (error) {
            return errorRes(res, error)
        }
    }
    async findAll(req, res) {
        try {
            const categories = await categorySchema.find()
            return successRes(res, categories)
        } catch (error) {
            return errorRes(res, error)
        }
    }
    async findOne(req, res) {
        try {
            const category = await categorySchema.findById(req.params?.id)
            if (!category) {
                throw new ApiError('Category not found by that ID', 404)
            }
            return successRes(res, category)
        } catch (error) {
            return errorRes(res, error)
        }
    }
    async update(req, res) {
        try {
            const category = await categorySchema.findById(req.params?.id)
            if (!category) {
                throw new ApiError('Category not found by that ID', 404)
            }
            const updatedCategory = await categorySchema.findByIdAndUpdate(req.params.id, req.body, { new: true })
            return successRes(res, updatedCategory)
        } catch (error) {
            return errorRes(res, error)
        }
    }
    async remove(req, res) {
        try {
            const category = await categorySchema.findById(req.params?.id)
            if (!category) {
                throw new ApiError('Category not found by that ID', 404)
            }
            await categorySchema.findByIdAndDelete(req.params.id);
            return successRes(res, {})
        } catch (error) {
            return errorRes(res, error)
        }
    }
}


export default new CategorController();