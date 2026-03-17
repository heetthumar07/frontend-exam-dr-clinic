import { useEffect, useState } from "react";
import {
  bookAppointment,
  getMyAppointments,
} from "../../api/patientApi";

export default function PatientDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const loadAppointments = async () => {
    try {
      const res = await getMyAppointments();
      setAppointments(res);
    } catch (err) {
      console.log(err);
    }
  };
  useEffect(() => {
    loadAppointments();
  }, []);

//   const handleBook = async () => {
//     try {
//       await bookAppointment({ date, time });

//       alert("Appointment Booked");

//       setDate("");
//       setTime("");

//       loadAppointments();
//     } catch (err) {
//       alert("Error booking appointment");
//     }
//   };

    const handleBook = async () => {
  try {

    const formattedDate = new Date(date).toISOString().split("T")[0];

    let [hour, minute] = time.split(":").map(Number);
    let endMinute = minute + 15;
    let endHour = hour;

    if (endMinute >= 60) {
      endMinute = endMinute - 60;
      endHour = hour + 1;
    }

    const startTime = `${hour.toString().padStart(2, "0")}:${minute
      .toString()
      .padStart(2, "0")}`;

    const endTime = `${endHour.toString().padStart(2, "0")}:${endMinute
      .toString()
      .padStart(2, "0")}`;

    const timeSlot = `${startTime}-${endTime}`;

    console.log({
      appointmentDate: formattedDate,
      timeSlot,
    });

    await bookAppointment({
      appointmentDate: formattedDate,
      timeSlot,
    });

    alert("Appointment Booked");

    loadAppointments();
  } catch (err) {
    console.log(err.response?.data);
    alert("Error booking appointment");
  }
};

  return (
    <div style={{ padding: "20px" }}>
      <h2>Patient Dashboard</h2>

      <h3>Book Appointment</h3>

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      <input
        type="time"
        value={time}
        onChange={(e) => setTime(e.target.value)}
      />

      <button onClick={handleBook}>Book</button>

      <hr />
      <h3>My Appointments</h3>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Date</th>
            <th>Time</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
            {appointments.map((a, i) => (
                <tr key={i}>
                <td>{a.appointmentDate}</td>
                <td>{a.timeSlot}</td>
                <td>{a.status}</td>
                </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}


