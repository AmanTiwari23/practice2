const express = require("express");
const razorpayInstence = require("../utils/razorpay");
const Payments = require("../models/Payments");
const router = express.Router();
require("dotenv").config();
const {
  validateWebhookSignature,
} = require("razorpay/dist/utils/razorpay-utils");

router.post("/payment/create", async (req, res) => {
  try {
    const { amount } = req.body;
    const order = await razorpayInstence.orders.create({
      amount: amount * 100,
      currency: "INR",
      receipt: "receipt#1",
    });

    console.log(order);

    const payment = new Payments({
      orderid: order.id,
      status: order.status,
      amount: order.amount,
      currency: order.currency,
      receipt: order.receipt,
    });

    const savedPayment = await payment.save();

    res.json({ ...savedPayment.toJSON(), keyId: process.env.RAZORPAY_KEY_ID });
  } catch (err) {
    return res.status(500).json({ msg: err.message });
  }
});

router.post("/payment/webhook", async (req, res) => {
  try {
    const webhookSignature = req.get("X-Razorpay-Signature");
    const isvalidwebhook = validateWebhookSignature(
      JSON.stringify(req.body),
      webhookSignature,
      process.env.RAZORPAY_WEBHOOK_SECRET
    );

    if (!isvalidwebhook) {
      console.log("invalid webhook signature");
      return res.status(400).json({ msg: "webhook signature is invalid" });
    }

    console.log("webhook verified :", req.body.event);

    const paymentDetails = req.body.payload.payment.entity;
    console.log(paymentDetails);
    const payment = await Payments.findOne({
      orderid: paymentDetails.order_id,
    });
    if (payment) {
      payment.status = paymentDetails.status;
      await payment.save();
      console.log("payment status updated in db", payment.status);
    }

    return res.status(200).json({ msg: "webhook verify successfuly" });
  } catch (err) {
    return res.status(500).json({ msg: err.message });
  }
});

module.exports = router;
