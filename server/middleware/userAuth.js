import jwt from 'jsonwebtoken';

const userAuth = async(req, res, next) => {
    const { token } = req.cookies;

    if (!token) {
        return res.json({ success: false, message: `not 1ewwauthenicated ` })
    }
    try {
        const decodetoken = jwt.verify(token, process.env.SECRET_KEY);


        if (decodetoken.id) {
            req.userId = decodetoken.id;

        } else {
            return res.json({ success: false, message: "not authenicated" })

        }
        next();
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })

    }

}

export default userAuth;