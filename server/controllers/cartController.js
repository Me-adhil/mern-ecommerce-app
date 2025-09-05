import User from "../models/User.js";


export const updateCart = async(req, res) => {
    try {
        const { userId, cartItem } = req.body;
        await User.findByIdAndUpdate(userId, { cartItems: cartItem })
        res.json({ success: true, message: "cart is updated" })
    } catch (error) {
        res.json({ success: false, message: error.message })

    }
}