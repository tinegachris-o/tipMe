// src/components/WorkerCards/WorkerCards.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./workerCard.css";
import apiRequest from "../../../utilis/axios";
const WorkerCards = () => {
  const [workers, setWorkers] = useState([]);
  const [selectedWorker, setSelectedWorker] = useState(null);
  const navigate = useNavigate();

  // Fetch workers from backend
  useEffect(() => {
    const fetchWorkers = async () => {
      try {
        const res = await apiRequest.get("/workers");

        setWorkers(res?.data);
        console.log(res?.data);
      } catch (error) {
        console.error("Error fetching workers:", err);
      }
    };
    fetchWorkers();
  }, []);

  return (
    <>
      {/* Grid of cards */}
      <div className="image-cards">
        {workers.map((worker) => (
          <div
            key={worker._id}
            className="image-card"
            onClick={() => setSelectedWorker(worker)}
          >
            <img src={worker.profilePic} alt={worker.name} />
            <p>{worker.name}</p>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedWorker && (
        <div className="modal" onClick={() => setSelectedWorker(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedWorker.profilePic}
              alt={selectedWorker.firstName}
              className="modal-img"
            />
            <h2>{selectedWorker.firtName}</h2>
            <p>Phone: {selectedWorker.phone}</p>
            <p>ID Number: {selectedWorker.idNumber}</p>
            <button
              onClick={() =>
                navigate("/tip", {
                  state: {
                    worker: {
                      phone: selectedWorker.phone,
                      name: selectedWorker.name,
                    },
                  },
                })
              }
            >
              Tip Now 💰
            </button>
            <button onClick={() => setSelectedWorker(null)}>Close</button>
          </div>
        </div>
      )}
    </>
  );
};

export default WorkerCards;
