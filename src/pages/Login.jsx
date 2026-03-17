import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
  try {
    const res = await api.post("/auth/login", {
      email,
      password,
    });
    const role = res.data.user.role.toLowerCase();

    localStorage.setItem("token", res.data.token);
    localStorage.setItem("role", role);

    if (role === "admin") navigate("/admin");
    else if (role === "doctor") navigate("/doctor");
    else if (role === "receptionist") navigate("/receptionist");
    else navigate("/patient");

  } catch (err) {
    alert("Login failed");
  }
};

//   const handleLogin = async () => {
//     try {

//         const res = await api.post("/auth/login", {
//             email,
//             password,
//         });
//         console.log(res.data);

//         const role = res.data.role.toLowerCase();
//         localStorage.setItem("token", res.data.token);
//         localStorage.setItem("role", role);

//         if (role === "admin") navigate("/admin");
//         else if (role === "doctor") navigate("/doctor");
//         else if (role === "receptionist") navigate("/receptionist");
//         else navigate("/patient");

      
//     //   localStorage.setItem("token", res.data.token);
//     //   localStorage.setItem("role", res.data.role);

//     //   if (res.data.role === "admin") navigate("/admin");
//     //   else if (res.data.role === "doctor") navigate("/doctor");
//     //   else if (res.data.role === "receptionist") navigate("/receptionist");
//     //   else navigate("/patient");

//     } catch (err) {
//       alert("Login failed");
//     }
//   };
return (
    <div>
      <h2>Login</h2>

      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        placeholder="Password"
        type="password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}