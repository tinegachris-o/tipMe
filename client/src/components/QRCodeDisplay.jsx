// src/components/QRCodeDisplay.jsx
import { QRCodeCanvas } from "qrcode.react";

const QRCodeDisplay = ({
  value = "https://tipme.com/pay?tinega",
  size = 200,
}) => {
  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h3>Scan to Tip</h3>
      <QRCodeCanvas
        value={value}
        size={size}
        bgColor="#ffffff"
        fgColor="#000000"
        level="H"
        includeMargin={true}
      />
    </div>
  );
};

export default QRCodeDisplay;
