import express from 'express'
import { getAllProducts } from '../controllers/productController.js'
export const itemsRouter = express.Router();

itemsRouter.get('/',getAllProducts)