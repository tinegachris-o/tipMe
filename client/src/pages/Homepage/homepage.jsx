import "./homepage.css";
import Navbar from "../../components/navbar/navbar";
import { FiSend, FiUserPlus } from "react-icons/fi";
import { Link } from "react-router-dom";
import WorkerCards from "../../components/worker/workerCard";

const Home = () => {
  return (
    <div className="home">
      <div className="backImage"></div>

      <div className="header">
        <div className="logo-box">
          <h1 className="logo">
            A<span>SA</span>NTE
          </h1>
          <p className="tagline">Tipping motivates service providers</p>
        </div>
        <div className="avatar">TC</div>
      </div>

      {/* Quote Card */}
      <div className="quote-box">
        <p className="quote">
          Gratitude is not only the greatest of virtues, but the parent of all
          the others.
          <br />– Cicero
        </p>
        <p className="user-id">Asante ID: TC14504</p>
        <div className="stripe" />
      </div>

      {/* Actions */}
      <div className="actions">
        <div className="action">
          <div className="circle blue">🛎️</div>
          <p className="icon-label">Reservations</p>
        </div>

        <Link to="/tip" className="action">
          <div className="circle yellow big">
            <FiSend size={25} />
            <span className="icon-label">Tip</span>
          </div>
        </Link>

        <div className="action">
          <div className="circle pink">
            <FiUserPlus size={22} />
          </div>
          <p className="subtext">Invite Friend</p>
        </div>
      </div>

      {/* Worker Cards */}
      <WorkerCards />

      {/* Bottom Drawer */}
      <div className="drawer">
        <div className="drawer-top">
          <span className="drawer-title">HIGHLIGHTS</span>
          <span className="more">SHOW MORE ⌃</span>
        </div>
        <div className="empty">No Transactions</div>
      </div>
    </div>
  );
};

export default Home;
