// utils/accessToken.js
import axios from "axios";
import dotenv from "dotenv";
dotenv.config({ path: "/home/tinega/Documents/Projects/tipme/server/.env" });

const { MPESA_CONSUMER_KEY, MPESA_CONSUMER_SECRET, MPESA_BASE_URL } =
  process.env;

export const generateAccessToken = async () => {
  const url = `${MPESA_BASE_URL}/oauth/v1/generate?grant_type=client_credentials`;
  const auth = Buffer.from(
    `${MPESA_CONSUMER_KEY}:${MPESA_CONSUMER_SECRET}`
  ).toString("base64");

  try {
    const response = await axios.get(url, {
      headers: {
        Authorization: `Basic ${auth}`,
      },
    });
    return response.data.access_token;
  } catch (err) {
    console.error(
      "❌ Error generating access token:",
      err.response?.data || err.message
    );
    throw err;
  }
};
