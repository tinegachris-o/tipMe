import { useLocation, useNavigate } from "react-router-dom";
import "./confirm.css";

const ConfirmPage = () => {
  const navigate = useNavigate();
  const { state: data } = useLocation();

  // Format phone for display — always in 254XXXXXXXXX
  const formatPhone = (phone) => {
    if (!phone) return "N/A";
    let cleaned = phone.toString().replace(/\D/g, "");
    if (cleaned.startsWith("0")) {
      cleaned = "254" + cleaned.slice(1);
    } else if (cleaned.startsWith("+")) {
      cleaned = cleaned.slice(1);
    }
    return cleaned;
  };

  return (
    <div className="confirm">
      <h2>🎉 Tip Sent Successfully!</h2>
      <div className="summary">
        <p>
          <strong>Worker Phone:</strong> {formatPhone(data?.workerPhone)}
        </p>
        <p>
          <strong>Amount:</strong> KES {data?.amount}
        </p>
        <p>
          <strong>Method:</strong> {data?.method?.toUpperCase()}
        </p>
        <p>
          <strong>Time:</strong> {new Date().toLocaleString()}
        </p>
      </div>

      <button className="btn" onClick={() => navigate("/")}>
        Tip Again
      </button>
    </div>
  );
};

export default ConfirmPage;
