import Order from "../models/Order.js";
import Product from "../models/Product.js";
import stripe from 'stripe';
import User from "../models/User.js";

export const placeOrder = async(req, res) => {
    try {
        const { userId, items, address } = req.body;
        if (!address || items.length === 0) {
            return res.json({ success: false, message: "invalid Data" });
        }
        let amount = await items.reduce(async(acc, item) => {
            const product = await Product.findById(item.product);
            return (await acc) + product.offerPrice * item.quantity;
        }, 0)
        amount += Math.floor(amount * 0.02);
        await Order.create({
            userId,
            items,
            amount,
            address,
            paymentType: 'COD',
        })

        return res.json({ success: true, message: "placed a order" });

    } catch (error) {
        console.log(error.message);
        return res.json({ success: false, message: error.message });

    }
}

export const getUserOrder = async(req, res) => {
    try {
        const { userId } = req.body;
        const orders = await Order.find({
            userId,
            $or: [{ paymentType: "COD" }, { isPaid: true }]
        }).populate("items.product address").sort({ createdAt: -1 });
        res.json({
            success: true,
            orders
        })
    } catch (error) {
        console.log(error.message);
        return res.json({ success: false, message: error.message });

    }
}







export const getAllorders = async(req, res) => {
    try {
        const orders = await Order.find({
            $or: [{ paymentType: "COD" }, { isPaid: true }]
        }).populate("items.product address").sort({ createdAt: -1 });
        res.json({
            success: true,
            orders
        })
    } catch (error) {
        console.log(error.message);
        return res.json({ success: false, message: error.message });

    }
}

export const placeOrderStripe = async(req, res) => {
    try {
        const { userId, items, address } = req.body;
        const { origin } = req.headers;

        if (!origin) {
            return res.status(400).json({ success: false, message: "Missing origin header" });
        }

        if (!address || items.length === 0) {
            return res.json({ success: false, message: "invalid Data" });

        }
        let productData = [];

        let amount = await items.reduce(async(acc, item) => {
            const product = await Product.findById(item.product);
            productData.push({
                name: product.name,
                price: product.offerPrice,
                quantity: item.quantity,
            })
            return (await acc) + product.offerPrice * item.quantity;
        }, 0)
        amount += Math.floor(amount * 0.02);
        const order = await Order.create({
            userId,
            items,
            amount,
            address,
            paymentType: 'online',
        })
        const stripeInstance = new stripe(process.env.STRIPE_SECRET_KEY);
        const lineItem = productData.map((item) => {
            return {
                price_data: {
                    currency: 'usd',
                    product_data: {
                        name: item.name,
                    },
                    unit_amount: Math.floor(item.price + item.price * 0.02) * 100,
                },
                quantity: item.quantity,
            }
        })
        const session = await stripeInstance.checkout.sessions.create({
            line_items: lineItem,
            mode: "payment",
            success_url: `${origin}/loader?next=myorders`,
            cancel_url: `${origin}/cart`,
            metadata: {
                orderId: order._id.toString(),
                userId,
            }
        })
        return res.json({ success: true, url: session.url });

    } catch (error) {
        console.log(error.message);
        return res.json({ success: false, message: error.message });

    }
}

//webhook contollrer

export const stripeWebHook = async(request, response) => {
    const sig = request.headers["stripe-signature"];
    let event;
    try {
        event = stripeInstance.webhooks.constructEvent(
            request.body,
            sig,
            process.env.STRIPE_WEBHOOK,
        );
    } catch (error) {
        response.status(400).send(`Webhook Error:${error.message}`)
    }
    switch (event.type) {
        case 'payment_intent.succeeded':
            {
                const paymentIntent = event.data.object;
                const paymentIntentId = paymentIntent.id;
                const session = await stripeInstance.checkout.sessions.list({
                    payment_intent: paymentIntentId,
                });
                const { orderId, userId } = session.data[0].metadata;
                await Order.findByIdAndUpdate(orderId, { isPaid: true })
                await User.findByIdAndUpdate(userId, { cartItems: {} })
                break;
            }
        case 'payment_intent.payment_failed':
            {
                const paymentIntent = event.data.object;
                const paymentIntentId = paymentIntent.id;
                const session = await stripeInstance.checkout.sessions.list({
                    payment_intent: paymentIntentId,
                });
                const { orderId } = session.data[0].metadata;
                await Order.findByIdAndDelete(orderId, { isPaid: true })
                break;
            }



        default:
            console.error(`Unhandle event Type ${event.type}`)
            break;
    }
    response.json({ received: true, })
}