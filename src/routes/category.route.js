import { Router } from "express";
import categoryController from "../controllers/category.controller.js";

const router = Router();


router
    .post('/', categoryController.create)
    .get('/', categoryController.findAll)
    .get('/:id',categoryController.findOne)
    .patch('/:id',categoryController.update)
    .delete('/:id', categoryController.remove)



export default router