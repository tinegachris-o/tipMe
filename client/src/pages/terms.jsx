import { Link } from "react-router-dom";
import "./terms.css";

const Terms = () => {
  return (
    <div className="terms-container">
      <h2>Terms and Conditions</h2>
      <p className="intro-text">
        By registering, you agree to the following terms:
      </p>
      <ul className="terms-list">
        <li>
          <strong>Information Accuracy:</strong> You must provide valid and
          honest details.
        </li>
        <li>
          <strong> Privacy:</strong> We protect your data according to our
          privacy policy.
        </li>

        <li>
          <strong>Content:</strong> You’re responsible for anything you upload
          or post.
        </li>
        <li>
          <strong>Suspension:</strong> We can suspend your account if rules are
          broken.
        </li>
        <li>
          <strong>Updates:</strong> These terms may change — we’ll keep you
          informed.
        </li>
      </ul>
      <p className="thank-you">Thanks for using our platform!</p>
      <Link to={"/"}>home</Link>
    </div>
  );

};
export default Terms;
