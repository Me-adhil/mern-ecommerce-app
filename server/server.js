import express from 'express';
import ConnectDB from './configs/db.js';
import 'dotenv/config';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import userRouter from './routes/userRoute.js';
import sellerRouter from './routes/sellerRoute.js';
import connectcloudinary from './configs/cloudinary.js';
import productRouter from './routes/productRoute.js';
import cartRouter from './routes/cartRoute.js';
import addressRouter from './routes/addressRoute.js';
import orderRouter from './routes/orderRouter.js';
import { stripeWebHook } from './controllers/orderontroller.js';

const app = express();
const port = process.env.PORT || 4000;
await ConnectDB();
await connectcloudinary();
const allowedOrgins = ['http://localhost:5173']
app.post('/stripe', express.raw({ type: 'application/json' }), stripeWebHook)
app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: allowedOrgins, credentials: true }));
app.get('/', (req, res) => res.send("API is Working in process"));
app.use('/api/user', userRouter);
app.use('/api/seller', sellerRouter);
app.use('/api/product', productRouter);
app.use('/api/cart', cartRouter);
app.use('/api/address', addressRouter);
app.use('/api/order', orderRouter);
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`)
});