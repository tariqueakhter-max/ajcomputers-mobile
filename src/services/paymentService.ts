import RazorpayCheckout from "react-native-razorpay";

import { API } from "../config/api";

export async function openRazorpayPayment({
  amount,
  customerName,
  mobileNumber,
  customerId,
}: {
  amount: number;
  customerName: string;
  mobileNumber: string;
  customerId: string;
}) {
  if (!API.RAZORPAY_KEY) {
    throw new Error(
      "Missing EXPO_PUBLIC_RAZORPAY_KEY"
    );
  }

  const options = {
    description: "AJCOMPUTERS Broadband Payment",

    currency: "INR",

    key: API.RAZORPAY_KEY,

    amount: Math.round(amount * 100),

    name: "AJCOMPUTERS",

    prefill: {
      name: customerName,
      contact: mobileNumber,
    },

    notes: {
      customer_id: customerId,
    },

    theme: {
      color: "#D4AF37",
    },
  };

const result =
  await RazorpayCheckout.open(
    options
  );

return result;

}