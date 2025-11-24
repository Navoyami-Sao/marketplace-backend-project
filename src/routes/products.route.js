import { Router } from "express";
import productsController from "../controllers/products.controller.js";




const productRouter = Router();

productRouter
    .post('/', productsController.create)
    .get('/', productsController.findAll)
    .get('/:id',productsController.findOne)
    .patch('/:id',productsController.update)
    .delete('/:id',productsController.delete)




export default productRouter;