import { useEffect, useState } from "react";
import { getClinic, getUsers, createUser } from "../../api/adminApi";
import toast from "react-hot-toast";

export default function AdminDashboard() {

  const [clinic, setClinic] = useState(null);

  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("doctor");
  const [password, setPassword] = useState("");

  const fetchData = async () => {
    try {
      const clinicData = await getClinic();
      const usersData = await getUsers();

      setClinic(clinicData);
      setUsers(usersData);
    } catch (err) {
      toast.error("Error loading data");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);
  const handleCreate = async () => {
    try {
      await createUser({ name, email, password, role });

      toast.success("User created");
      setName("");
      setEmail("");
      setPassword("");

      fetchData();
    } catch (err) {
      toast.error("Error creating user");
    }
  };

    return (
    <div style={{ padding: "20px" }}>
      <h2>Admin Dashboard</h2>
      <h3>Clinic Info</h3>
      {clinic && (
        <div>
          <p>Name: {clinic.name}</p>
          <p>Code: {clinic.code}</p>
        </div>
      )}
      

      <h3>Create User</h3>
      <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />

      <select onChange={(e) => setRole(e.target.value)}>
        <option value="doctor">Doctor</option>
        <option value="receptionist">Receptionist</option>
        <option value="patient">Patient</option>
      </select>

      <button onClick={handleCreate}>Create</button>


      <h3>Users</h3>
      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u, i) => (
            <tr key={i}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}




