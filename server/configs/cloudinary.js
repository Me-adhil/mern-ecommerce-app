import { v2 as cloudinary } from 'cloudinary';

const connectcloudinary = async() => {
    cloudinary.config({
        cloud_name: process.env.CLOUDINARY_DOMAIN,
        api_key: process.env.CLOUDINARY_KEY,
        api_secret: process.env.CLOUDINARY_SECRETKEY
    });
}
export default connectcloudinary;