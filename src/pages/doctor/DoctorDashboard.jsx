import { useEffect, useState } from "react";
import {
  getDoctorQueue,
  addPrescription,
  addReport,
} from "../../api/doctorApi";

export default function DoctorDashboard() {
  const [queue, setQueue] = useState([]);

  const [prescription, setPrescription] = useState("");
  const [report, setReport] = useState("");

  const [selectedId, setSelectedId] = useState(null);

  const loadQueue = async () => {
    try {
      const res = await getDoctorQueue();
      console.log("DOCTOR QUEUE:", res);
      setQueue(res || []);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadQueue();
  }, []);

  const handlePrescription = async () => {
    try {
      await addPrescription(selectedId, { text: prescription });

      alert("Prescription Added");

      setPrescription("");
      setSelectedId(null);

      loadQueue();
    } catch (err) {
      alert("Error adding prescription");
    }
  };

  const handleReport = async () => {
    try {
      await addReport(selectedId, { text: report });

      alert("Report Added");

      setReport("");
      setSelectedId(null);

      loadQueue();
    } catch (err) {
      alert("Error adding report");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Doctor Dashboard</h2>

      <h3>Today's Patients</h3>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Appointment ID</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {queue.length === 0 ? (
            <tr>
              <td colSpan="3">No Patients</td>
            </tr>
          ) : (
            queue.map((q, i) => (
              <tr key={i}>
                <td>{q.appointmentId}</td>
                <td>{q.status}</td>

                <td>
                  <button onClick={() => setSelectedId(q.appointmentId)}>
                    Select
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <hr />

      <h3>Add Prescription</h3>

      <textarea
        placeholder="Enter prescription"
        value={prescription}
        onChange={(e) => setPrescription(e.target.value)}
      />

      <br />

      <button onClick={handlePrescription}>
        Submit Prescription
      </button>

      <hr />
      <h3>Add Report</h3>

      <textarea
        placeholder="Enter report"
        value={report}
        onChange={(e) => setReport(e.target.value)}
      />

      <br />

      <button onClick={handleReport}>
        Submit Report
      </button>
    </div>
  );
}