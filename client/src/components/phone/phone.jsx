// src/components/Phone.jsx
import React, { useState, useEffect } from "react";

const Phone = ({ value, onChange, onValidChange }) => {
  const [input, setInput] = useState(value || "");
  const [isValid, setIsValid] = useState(false);

  // Normalize phone to 254XXXXXXXXX format
  const formatPhoneNumber = (number) => {
    const trimmed = number.trim().replace(/\s+/g, "");
    if (trimmed.startsWith("+254")) {
      return trimmed.slice(1); // remove the +
    }
    if (trimmed.startsWith("07") || trimmed.startsWith("01")) {
      return "254" + trimmed.slice(1);
    }
    if (trimmed.startsWith("254")) {
      return trimmed;
    }
    return trimmed;
  };

  // Allow 2547XXXXXXXX or 2541XXXXXXXX
  const isValidPhoneNumber = (number) => {
    return /^254(7\d{8}|1\d{8})$/.test(number);
  };
useEffect(() => {
  const formatted = formatPhoneNumber(input);
  const valid = isValidPhoneNumber(formatted);

  console.log("RAW INPUT:", input);
  console.log("FORMATTED:", formatted);
  console.log("VALID:", valid);

  setIsValid(valid);
  onChange(formatted);
  onValidChange?.(valid);
}, [input]);

  

  return (
    <div>
      <input
        type="tel"
        placeholder="Enter phone e.g. 254799112233"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="tip-input"
        style={{width:"289px"}}
      />
      {!isValid && input.length > 0 && (
        <p className="text-red-500 text-sm mt-1">Invalid Kenyan phone number</p>
      )}
    </div>
  );
};

export default Phone;
