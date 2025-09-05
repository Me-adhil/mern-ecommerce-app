import express from 'express'
import userAuth from '../middleware/userAuth.js';
import { getAllorders, getUserOrder, placeOrder, placeOrderStripe } from '../controllers/orderontroller.js';
import authSeller from '../middleware/authSelller.js';


const orderRouter = express.Router();

orderRouter.post('/cod', userAuth, placeOrder);
orderRouter.post('/user', userAuth, getUserOrder);
orderRouter.get('/seller', authSeller, getAllorders);
orderRouter.post('/stripe', userAuth, placeOrderStripe);

export default orderRouter;