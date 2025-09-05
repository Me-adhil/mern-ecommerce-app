import Product from './../models/Product.js';
import { v2 as cloudinary } from 'cloudinary';


//api add product : api/product/add
export const addProduct = async(req, res) => {
    try {
        let productData = JSON.parse(req.body.productData);
        const images = req.files;
        let imageurl = await Promise.all(
            images.map(async(item) => {
                let result = await cloudinary.uploader.upload(item.path, { resource_type: 'image' });
                return result.secure_url
            })

        )
        await Product.create({...productData, image: imageurl });
        res.json({ success: true, message: "product added" });
    } catch (error) {
        res.json({ success: false, message: error.message });

    }

}

//api get product : api/product/list
export const getproductList = async(req, res) => {
    try {
        let products = await Product.find({});
        res.json({ success: true, products });

    } catch (error) {
        res.json({ success: false, message: error.message });

    }

}

//api get product : api/product/id
export const productById = async(req, res) => {
    try {
        const { id } = req.body;
        let product = await Product.findById(id);
        res.json({ success: true, product });

    } catch (error) {
        res.json({ success: false, message: error.message });

    }
}

//api get product : api/product/stock
export const changeStock = async(req, res) => {
    try {
        const { id, inStock } = req.body;
        await Product.findByIdAndUpdate(id, { inStock });
        res.json({ success: true, message: "stock is updated" });

    } catch (error) {
        res.json({ success: false, message: error.message });

    }
}