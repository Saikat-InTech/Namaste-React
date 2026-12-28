import Razorpay from "razorpay";

const keyId = process.env.Key_ID;
const keySecret = process.env.Secret_Key;

if (!keyId || !keySecret) {
  throw new Error("Key_ID and Secret_Key must be set in the project .env file.");
}

export const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });
export { keyId };
