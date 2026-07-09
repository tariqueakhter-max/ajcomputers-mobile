import RazorpayCheckout from "react-native-razorpay";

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
  const options = {
    description: "AJCOMPUTERS Broadband Payment",

    currency: "INR",

    key: "rzp_live_SZj3GXorFtXOgG",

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

console.log(
  "RAZORPAY RESULT",
  JSON.stringify(result, null, 2)
);

return result;

}