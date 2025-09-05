import jwt from 'jsonwebtoken';


//RsgisterUserApi: /api/seller/login 


export const sellerLogin = async(req, res) => {

    try {
        const { email, password } = req.body;
        if (password === process.env.SELLER_PASSWORD && email === process.env.SELLER_EMAIL) {
            const token = jwt.sign({ email }, process.env.SECRET_KEY, { expiresIn: '7d' })
            res.cookie('sellerToken', token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
                maxAge: 7 * 24 * 60 * 60 * 1000,
            });
            return res.json({ success: true, message: "logined" });

        } else {
            return res.json({ success: false, message: "invalid seller email or password" });

        }


    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })

    }
}

//SellerApi: /api/seller/seller-auth 
export const isSellerAuth = async(req, res) => {
    try {
        return res.json({ success: true });
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })

    }
}




//RsgisterUserApi: /api/seller/logout 
export const sellerLogout = async(req, res) => {
    try {
        res.clearCookie('sellerToken', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
        })
        return res.json({ success: true, message: "logout" })
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })

    }
}