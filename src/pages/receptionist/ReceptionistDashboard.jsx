import { useEffect, useState } from "react";
import { getQueue, updateStatus } from "../../api/receptionistApi";

export default function ReceptionistDashboard() {
  const [date, setDate] = useState("");
  const [queue, setQueue] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadQueue = async () => {
    if (!date) return;

    setLoading(true);

    try {
      const res = await getQueue(date);

      console.log("QUEUE DATA:", res);

      // Always set array safely
      if (Array.isArray(res)) {
        setQueue(res);
      } else {
        setQueue([]);
      }

    } catch (err) {
      console.log("ERROR:", err.response?.data);
      setQueue([]); // prevent crash
    }

    setLoading(false);
  };

  useEffect(() => {
    loadQueue();
  }, [date]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Receptionist Dashboard</h2>

      {/* DATE INPUT */}
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <hr />

      <h3>Daily Queue</h3>

      {/* LOADING */}
      {loading && <p>Loading...</p>}

      {/* TABLE */}
      {!loading && (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>ID</th>
              <th>Token</th>
              <th>Appointment ID</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {queue.length === 0 ? (
              <tr>
                <td colSpan="4">No Data</td>
              </tr>
            ) : (
              queue.map((q, i) => (
                <tr key={i}>
                  <td>{q.id}</td>
                  <td>{q.tokenNumber}</td>
                  <td>{q.appointmentId}</td>
                  <td>{q.status}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}