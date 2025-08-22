// src/pages/TipPage.jsx
import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Phone from "../../components/phone/phone";
import axios from "axios";
import "./tippage.css";

const TipPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // ✅ Accept BOTH shapes:
  // - { state: { worker: { phone, name, profilePic|image } } }
  // - { state: { phone, name?, image? } }
  const passed = location.state || {};
  const initialPhone = passed?.worker?.phone || passed?.phone || "";
  const initialName = passed?.worker?.name || passed?.name || "";
  const initialImage =
    passed?.worker?.profilePic || passed?.worker?.image || passed?.image || "";

  const cameFromCard = Boolean(initialPhone);

  const [inputValue, setInputValue] = useState(initialPhone);
  const [isPhoneValid, setIsPhoneValid] = useState(cameFromCard);
  const [showTipOptions, setShowTipOptions] = useState(cameFromCard);
  const [selectedAmount, setSelectedAmount] = useState("");
  const [currency, setCurrency] = useState("KES");
  const [mode, setMode] = useState("phone");

  // If we arrived from a card, show a friendly toast & skip first step
  useEffect(() => {
    if (cameFromCard) {
      setIsPhoneValid(true);
      setShowTipOptions(true);
      if (initialName) toast.success(`Tipping ${initialName}`);
    }
  }, [cameFromCard, initialName]);

  const handleProceed = async () => {
    // Skip if autofilled from card
    if (cameFromCard) return;

    if (mode === "phone") {
      if (!isPhoneValid) {
        toast.error(
          "Invalid phone number. Use format +2547xxxxxxx or +2541xxxxxxx"
        );
        return;
      }
      try {
        const res = await axios.get(
          `http://localhost:8000/api/workers/check-phone/${inputValue}`
        );
        if (res.data && res.data.worker) {
          setShowTipOptions(true);
          toast.success(`Worker found: ${res.data.worker.name}`);
        }
      } catch (error) {
        toast.error(
          error.response?.data?.message || "Worker not found. Please try again."
        );
      }
    } else {
      // ASANTE ID path (unchanged)
      if (!/^ASANTE\d{3,}$/.test(inputValue.trim().toUpperCase())) {
        toast.error("Invalid Asante ID (e.g. ASANTE123)");
        return;
      }
      setShowTipOptions(true);
    }
  };

  const getEmoji = (amt) => {
    const value = parseInt(amt, 10);
    if (value >= 1000) return "❤️";
    if (value >= 500) return "😄";
    if (value >= 50) return "🙂";
    return "";
  };

  const handleTipClick = (amount) => {
    const emoji = getEmoji(amount);
    setSelectedAmount(`${amount} ${emoji}`);
  };

  const handleCustomAmount = (e) => {
    const val = e.target.value.replace(/[^\d]/g, "");
    setSelectedAmount(val);
  };

  const handleGoBack = () => navigate(-1);

  const handleToggleMode = () => {
    setInputValue("");
    setShowTipOptions(false);
    setMode((prev) => (prev === "phone" ? "asante" : "phone"));
  };

  const handleCurrencyChange = (newCurrency) => {
    setCurrency(newCurrency);
    setSelectedAmount("");
  };

  const tipAmounts = currency === "KES" ? [1000, 500, 50] : [10, 5, 1];

  return (
    <div className="tipPage-bg">
      <div className="tipPage">
        <button className="go-back-btn" onClick={handleGoBack}>
          <FaArrowLeft /> back
        </button>

        {/* Optional: show worker header if we know them */}
        {(initialName || initialImage) && (
          <div className="worker-profile">
            {initialImage ? (
              <img
                src={initialImage}
                alt={initialName || "Worker"}
                className="worker-img"
              />
            ) : null}
            {initialName ? <h3>{initialName}</h3> : null}
          </div>
        )}

        {/* Step 1: phone/ID entry (hidden if we came from a card) */}
        {!showTipOptions ? (
          <div className="title">
            <p className="tip-title">
              {mode === "phone"
                ? "Enter service worker’s phone number to proceed"
                : "Enter service worker’s Asante ID to proceed"}
            </p>

            {mode === "phone" ? (
              <Phone
                value={inputValue}
                onChange={setInputValue}
                onValidChange={setIsPhoneValid}
                // NOTE: Phone component might not support `disabled`.
                // We only render this block when NOT coming from a card anyway.
              />
            ) : (
              <input
                type="text"
                placeholder="e.g. ASANTE123"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="tip-input"
              />
            )}

            {inputValue.trim() && (
              <button className="proceed-btn" onClick={handleProceed}>
                Proceed
              </button>
            )}

            <button className="switch-mode-btn" onClick={handleToggleMode}>
              {mode === "phone"
                ? " enter their Asante ID"
                : "enter their phone number"}
            </button>
          </div>
        ) : (
          // Step 2: amount selection
          <>
            <p className="tip-title">
              How much would you like to tip to +{inputValue}?
            </p>

            <div className="currency-select-wrapper">
              <select
                value={currency}
                onChange={(e) => handleCurrencyChange(e.target.value)}
                className="currency-dropdown"
              >
                <option value="KES">🇰🇪 Kenyan Shilling</option>
                <option value="USD">🇺🇸 US Dollar</option>
              </select>
              <span className="custom-arrow">▼</span>
            </div>

            <div className="tip-buttons">
              {tipAmounts.map((amt) => (
                <button
                  key={amt}
                  onClick={() => handleTipClick(amt)}
                  className={
                    selectedAmount.toString().startsWith(amt.toString())
                      ? "selected"
                      : ""
                  }
                >
                  {currency === "KES" ? `KSh ${amt}` : `$${amt}`}{" "}
                  {getEmoji(amt)}
                </button>
              ))}
            </div>

            <input
              type="text"
              value={selectedAmount}
              onChange={handleCustomAmount}
              placeholder={
                currency === "KES"
                  ? "Custom amount (KES)"
                  : "Custom amount (USD)"
              }
              className="tip-input"
            />

            {selectedAmount && (
              <>
                <p className="selected-display">
                  You’re tipping{" "}
                  {currency === "KES"
                    ? `KSh ${selectedAmount.replace(/[^0-9]/g, "")}`
                    : `$${selectedAmount.replace(/[^0-9]/g, "")}`}
                </p>

                <button
                  onClick={() =>
                    // inside TipPage.jsx — replace the existing navigate("/pay", { state: { ... } })
                    navigate("/pay", {
                      state: {
                        amount: selectedAmount.replace(/[^0-9]/g, ""),
                        currency,
                        // workerPhone: the worker's phone (recipient) — use initialPhone when coming from card
                        workerPhone: initialPhone || inputValue,
                        // payerPhone: the phone that will receive the M-Pesa prompt (payer).
                        // If you collect payer phone elsewhere, pass it here; for now we use inputValue as fallback.
                        payerPhone: inputValue,
                        name: initialName || undefined,
                        image: initialImage || undefined,
                      },
                    })
                  }
                  className="proceed-btn"
                >
                  Continue to Payment
                </button>
              </>
            )}
          </>
        )}

        <ToastContainer position="top-center" autoClose={3000} />
      </div>
    </div>
  );
};

export default TipPage;
