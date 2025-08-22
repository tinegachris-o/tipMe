import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// image imports
import mpesa from "../../../public/mpesa.png";
import card from "../../../public/credit.png";

// ✅ Helper to normalize phone numbers to Safaricom format
function normalizePhone(phone) {
  if (!phone) return "";
  phone = phone.toString().trim();
  phone = phone.replace(/\D/g, ""); // remove non-digits
  // handle leading 0 => 2547xxxxxxx
  if (phone.startsWith("0") && phone.length >= 9) {
    return "254" + phone.slice(1);
  }
  // handle +2547xxxxxxx and +254...
  if (phone.startsWith("254") && phone.length >= 12) {
    return phone; // already normalized
  }
  if (phone.startsWith("254") && phone.length === 11) {
    // defensive check (rare)
    return phone;
  }
  if (phone.startsWith("7") && phone.length === 9) {
    // local short format 7xxxxxxxx
    return "254" + phone;
  }
  if (phone.startsWith("+254")) {
    return "254" + phone.slice(4);
  }
  return phone; // fallback
}

const Payment = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { amount, currency = "KES", phone, workerPhone } = location.state || {};

  const [method, setMethod] = useState("mpesa");
  const [cardDetails, setCardDetails] = useState({
    number: "",
    expiry: "",
    cvv: "",
  });
  const [phoneNumber, setPhoneNumber] = useState("");

  const handlePay = async () => {
    try {
      if (method === "mpesa") {
        let phoneToUse = phoneNumber || phone;
        if (!phoneToUse) {
          toast.error("Please enter phone number");
          return;
        }

        // normalize payer
        phoneToUse = normalizePhone(phoneToUse);

        // normalize workerPhone (in case TipPage passed +254 or 07...)
        const workerPhoneToSend = normalizePhone(
          workerPhone || location.state?.workerPhone || ""
        );

        console.log("Payer phone:", phoneToUse);
        console.log("Worker phone (sent):", workerPhoneToSend);

        // Use encodeURIComponent to be safe
        const url = `http://localhost:8000/api/mpesa/stkpush?phone=${encodeURIComponent(
          phoneToUse
        )}&amount=${encodeURIComponent(
          amount
        )}&workerPhone=${encodeURIComponent(workerPhoneToSend)}`;

        const res = await fetch(url, {
          method: "GET",
          credentials: "include",
        });

        const data = await res.json();

        if (res.ok) {
          toast.success("STK Push sent ✅. Check your phone.");
          console.log("MPESA Response:", data);
        } else {
          toast.error(data.error || "Payment failed");
          return;
        }
      } else if (method === "card") {
        if (!cardDetails.number || !cardDetails.expiry || !cardDetails.cvv) {
          toast.error("Please fill all card details");
          return;
        }

        const res = await fetch("http://localhost:8000/api/card/charge", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            cardNumber: cardDetails.number,
            expiry: cardDetails.expiry,
            cvv: cardDetails.cvv,
            amount,
          }),
        });

        const data = await res.json();

        if (res.ok) {
          toast.success("Card payment processed ✅");
          console.log("Card Response:", data);
        } else {
          toast.error(data.error || "Card payment failed");
          return;
        }
      }

      setTimeout(() => {
        navigate("/confirm", {
          state: {
            amount,
            method,
            // keep payer phone separate
            payerPhone: phoneNumber || phone,
            // worker phone (from location.state when opening Payment page)
            workerPhone: location.state?.workerPhone || location.state?.phone,
            card: method === "card" ? cardDetails : null,
          },
        });
      }, 1500);
    } catch (error) {
      toast.error("Payment request failed");
      console.error(error);
    }
  };

  return (
    <div
      style={{
        padding: "2rem",
        textAlign: "center",
        fontFamily: "sans-serif",
        backgroundColor: "blueviolet",
        height: "100vh",
      }}
    >
      <h2 style={{ marginBottom: "1.5rem" }}>Choose Payment Method</h2>
      <button
        onClick={() => navigate(-1)}
        style={{
          marginBottom: "1rem",
          background: "#f3f4f6",
          border: "none",
          padding: "8px 16px",
          borderRadius: "6px",
          cursor: "pointer",
          width: "20px",
          height: "25px",
        }}
      >
        ← Back
      </button>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "1rem",
          marginBottom: "2rem",
        }}
      >
        <button
          onClick={() => setMethod("mpesa")}
          style={{
            border: method === "mpesa" ? "2px solid #10b981" : "1px solid #ccc",
            borderRadius: "12px",
            background: method === "mpesa" ? "#d1fae5" : "#f9fafb",
            padding: "10px 20px",
            cursor: "pointer",
            transition: "0.3s",
          }}
        >
          <img
            src={mpesa}
            alt="M-Pesa"
            style={{ width: "80px", marginBottom: "5px" }}
          />
          <div style={{ fontSize: "0.9rem" }}>M-Pesa</div>
        </button>

        <button
          onClick={() => setMethod("card")}
          style={{
            border: method === "card" ? "2px solid #3b82f6" : "1px solid #ccc",
            borderRadius: "12px",
            background: method === "card" ? "#dbeafe" : "#f9fafb",
            padding: "10px 20px",
            cursor: "pointer",
            transition: "0.3s",
          }}
        >
          <img
            src={card}
            alt="Card"
            style={{ width: "80px", marginBottom: "5px", border: "0px" }}
          />
          <div style={{ fontSize: "0.9rem" }}>Card</div>
        </button>
      </div>

      {method === "mpesa" ? (
        <div style={{ marginBottom: "1.5rem" }}>
          <input
            type="tel"
            placeholder="Enter M-Pesa Phone Number"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            style={{
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              width: "80%",
            }}
          />
        </div>
      ) : (
        <div
          style={{
            marginBottom: "1.5rem",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <input
            type="text"
            placeholder="Card Number"
            value={cardDetails.number}
            onChange={(e) =>
              setCardDetails({ ...cardDetails, number: e.target.value })
            }
            style={{
              marginBottom: "10px",
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              width: "80%",
            }}
          />
          <input
            type="text"
            placeholder="Expiry Date (MM/YY)"
            value={cardDetails.expiry}
            onChange={(e) =>
              setCardDetails({ ...cardDetails, expiry: e.target.value })
            }
            style={{
              marginBottom: "10px",
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              width: "80%",
            }}
          />
          <input
            type="password"
            placeholder="CVV"
            value={cardDetails.cvv}
            onChange={(e) =>
              setCardDetails({ ...cardDetails, cvv: e.target.value })
            }
            style={{
              marginBottom: "10px",
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              width: "80%",
            }}
          />
        </div>
      )}

      <button
        onClick={handlePay}
        style={{
          background: "#111827",
          color: "white",
          padding: "14px 32px",
          borderRadius: "8px",
          fontSize: "1rem",
          cursor: "pointer",
        }}
      >
        Pay Now ({currency} {amount})
      </button>

      <ToastContainer />
    </div>
  );
};

export default Payment;
