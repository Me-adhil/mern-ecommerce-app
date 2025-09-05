import jwt from 'jsonwebtoken';


const authSeller = async(req, res, next) => {
    const { sellerToken } = req.cookies;
    if (!sellerToken) {
        return res.json({ success: false, message: `not 1ewwauthenicated ` })
    }
    try {
        const decodetoken = jwt.verify(sellerToken, process.env.SECRET_KEY);

        if (decodetoken.email === process.env.SELLER_EMAIL) {
            next();
        } else {
            return res.json({ success: false, message: `not 1ewwauthenicated ` })

        }

    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })

    }
}
export default authSeller;