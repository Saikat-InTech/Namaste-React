import { useState } from "react";

const API_URL = "https://namaste-react-wxz4.onrender.com/api/payments";
const CHECKOUT_SCRIPT = "https://checkout.razorpay.com/v1/checkout.js";

const loadRazorpay = () =>
  new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement("script");
    script.src = CHECKOUT_SCRIPT;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

const PayNowButton = ({ amount, itemName }) => {
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const payNow = async () => {
    setBusy(true);
    setFeedback(null);
    try {
      const loaded = await loadRazorpay();
      if (!loaded) throw new Error("Could not load Razorpay Checkout.");
      const orderResponse = await fetch(`${API_URL}/order`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount }),
      });
      const order = await orderResponse.json();
      if (!orderResponse.ok) throw new Error(order.message || "Could not create order.");

      const checkout = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: "Food Ordering",
        description: itemName,
        order_id: order.orderId,
        handler: async (result) => {
          try {
            const response = await fetch(`${API_URL}/verify`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(result),
            });
            const verification = await response.json();
            if (!response.ok) throw new Error(verification.message || "Verification failed.");
            setFeedback({
              type: "success",
              text: `Thank you! Your payment was successful. Payment ID: ${verification.paymentId}`,
            });
          } catch (error) {
            setFeedback({ type: "error", text: error.message });
          }
          setBusy(false);
        },
        modal: {
          ondismiss: () => {
            setBusy(false);
            setFeedback({ type: "error", text: "Checkout was closed before payment completed." });
          },
        },
        theme: { color: "#2563eb" },
      });

      checkout.on("payment.failed", (event) => {
        setFeedback({
          type: "error",
          text: event.error?.description || "Payment failed. Please try again.",
        });
        setBusy(false);
      });
      checkout.open();
    } catch (error) {
      setFeedback({ type: "error", text: error.message });
      setBusy(false);
    }
  };

  return (
    <div>
      <button
        type="button"
        className="mt-3 rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-60"
        onClick={payNow}
        disabled={busy}>
        {busy ? "Opening checkout..." : `Pay Now - Rs ${(amount / 100).toFixed(2)}`}
      </button>
      {feedback && (
        <p
          role="status"
          className={`mt-2 ${feedback.type === "success" ? "text-green-700" : "text-red-700"}`}>
          {feedback.text}
        </p>
      )}
    </div>
  );
};

export default PayNowButton;
