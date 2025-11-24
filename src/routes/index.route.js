import { Router } from "express";

import categoryRouter from '../routes/category.route.js'
import productRouter from "./products.route.js";

const router = Router();

router
    .use('/category', categoryRouter)
    .use('/products', productRouter)

export default router;