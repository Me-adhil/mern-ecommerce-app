import express from "express"
import userAuth from "../middleware/userAuth.js";
import { addAddress, getAddress } from "../controllers/addressContoller.js";

const addressRouter = express.Router();
addressRouter.post('/add', userAuth, addAddress);
addressRouter.post('/get', userAuth, getAddress);


export default addressRouter;