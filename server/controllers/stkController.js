import axios from "axios";
import dotenv from "dotenv";
import moment from "moment";
import { generateAccessToken } from "../utilis/accessToken.js";
import Worker from "../models/worker.model.js";
import { normalizePhone } from "../utilis/normalizePhone.js";

dotenv.config({ path: "/home/tinega/Documents/Projects/tipme/server/.env" });

export const stkPush = async (req, res) => {
  try {
    const accessToken = await generateAccessToken();
    const url = `${process.env.MPESA_BASE_URL}/mpesa/stkpush/v1/processrequest`;

    const timestamp = moment().format("YYYYMMDDHHmmss");
    const password = Buffer.from(
      `${process.env.MPESA_SHORTCODE}${process.env.MPESA_PASSKEY}${timestamp}`
    ).toString("base64");

    // Accept either query or body
    const payerRaw = req.query.phone || req.body.phone || "";
    const amountRaw = req.query.amount || req.body.amount || "1";
    const workerRaw = req.query.workerPhone || req.body.workerPhone || "";

    // Normalize both phones
    const payerPhone = normalizePhone(payerRaw); // fallback for testing
    const amount = Number(amountRaw) || 1;
    const workerPhone = normalizePhone(workerRaw);

    // Debug logs — ok for dev, remove in prod
    console.log("STK push called:", {
      payerRaw,
      payerPhone,
      workerRaw,
      workerPhone,
      amount,
    });

    // Find worker by normalized phone
    let accountReference = "Unknown Worker";
    if (workerPhone) {
      const worker = await Worker.findOne({ phone: workerPhone });
      console.log("Worker lookup result:", worker);
      if (worker) {
        accountReference = worker.name;
      }
    }

    const payload = {
      BusinessShortCode: process.env.MPESA_SHORTCODE,
      Password: password,
      Timestamp: timestamp,
      TransactionType: "CustomerPayBillOnline",
      Amount: amount,
      PartyA: payerPhone, // payer (gets the prompt)
      PartyB: process.env.MPESA_SHORTCODE,
      PhoneNumber: payerPhone,
      CallBackURL: process.env.CALLBACK_URL,
      AccountReference: accountReference,
      TransactionDesc: `Tip for ${accountReference}`,
    };

    const response = await axios.post(url, payload, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    res.status(200).json({ message: "STK Push Sent!", data: response.data });
  } catch (error) {
    console.error("STK Error: ", error.response?.data || error.message);
    res.status(500).json({ error: "Failed to send STK Push" });
  }
};
