const mongoose = require("mongoose");
const responseg = require("./../responses");
// import Stripe from "stripe";
const User = mongoose.model("User");
const Stripe = require("stripe")
const stripe = new Stripe(process.env.NEXT_PUBLIC_STRIPE_API_SECRET_KEY);
const lookup = require('country-code-lookup')



module.exports = {
  poststripe: async (req, res) => {

    try {
      // const user = await User.findById(req.user.id);
      // console.log(user)
      const shipping = req.body.shipping
      // const country = lookup.byCountry(shipping.country)
      // console.log(country)
      // shipping.country = country.fips
      const priceFormatStripe = Math.round(req.body.price * 100);
      const paymentIntent = await stripe.paymentIntents.create({
        amount: priceFormatStripe,
        currency: req.body.currency,
        // automatic_payment_methods: {
        //   enabled: true,
        // },
        payment_method_types: ["card", "afterpay_clearpay"],
        shipping
      });
      console.log(paymentIntent)
      res.status(200).send({
        clientSecret: paymentIntent.client_secret,
        price: req.body.price,
        error: null,
      });
    } catch (err) {
      console.log(err);
      res.status(500).json({ success: false, error: err.message });
    }
  },


};
