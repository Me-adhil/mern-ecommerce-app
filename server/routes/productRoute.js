import express from 'express'
import { upload } from '../configs/multer.js';
import authSeller from '../middleware/authSelller.js';
import { addProduct, changeStock, getproductList, productById } from '../controllers/productController.js';


const productRouter = express.Router();

productRouter.post('/add', upload.array(['images']), authSeller, addProduct);
productRouter.get('/list', getproductList);
productRouter.get('/id', productById);
productRouter.post('/stock', authSeller, changeStock);

export default productRouter;