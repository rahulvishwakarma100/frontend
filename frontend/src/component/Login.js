import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("⚠️ Email aur Password dono zaroori hain!");
      return;
    }

    // ✅ Static Admin Check (temporary)
    if (email === "admin@gmail.com" && password === "admin@100") {
      alert("✅ Welcome Admin!");
      localStorage.setItem("role", "admin");
      navigate("/dashboard", { replace: true });
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/login", {
        email,
        password,
      });

      if (res.data.success) {
        const user = res.data.user;
        const token = res.data.token || "usertoken123";

        console.log("✅ Logged in User ID:", user.id);

        localStorage.clear();
        sessionStorage.clear();

        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));
        localStorage.setItem("role", "user");

        await axios.post("http://localhost:5000/update-permission", {
          id: user.id,
          canChat: 1,
          canCall: 1,
        });

        alert(`✅ Welcome ${user.full_name || "User"}! Login Successful.`);
        navigate("/home", { replace: true });
        setTimeout(() => window.location.reload(), 400);
      } else {
        alert(res.data.message || "❌ Invalid email or password!");
      }
    } catch (err) {
      console.error("Server Error:", err);
      alert("⚠️ Server not responding. Please try again later.");
    }
  };

  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top px-3 shadow">
        <a className="navbar-brand fw-bold text-warning" href="/home">
          MySite
        </a>
        <div className="d-lg-none d-flex flex-row gap-2 mt-2">
          <a href="/" className="btn btn-outline-light btn-sm">
            Sign In
          </a>
          <a href="/register" className="btn btn-warning btn-sm text-dark">
            Sign Up
          </a>
        </div>
      </nav>

      {/* Login Card */}
      <div
        className="d-flex justify-content-center align-items-center"
        style={{
          minHeight: "100vh",
          background:
            "linear-gradient(315deg, rgb(202 155 70), rgb(212 108 70))",
          padding: "20px",
        }}
      >
        <div
          className="card p-4 shadow-lg"
          style={{
            maxWidth: "400px",
            width: "100%",
            borderRadius: "16px",
            background:
              "linear-gradient(315deg, rgba(172,119,41,0.9), rgba(195,94,57,0.9))",
            color: "white",
          }}
        >
          <h2 className="text-center mb-4">Login</h2>
          <form onSubmit={handleLogin} className="d-flex flex-column">
            <label className="mb-1">Email</label>
            <input
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-control mb-3"
              style={{ borderRadius: "8px" }}
              required
            />

            <label className="mb-1">Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-control mb-4"
              style={{ borderRadius: "8px" }}
              required
            />

            <button
              type="submit"
              className="btn btn-success fw-bold"
              style={{ borderRadius: "8px", padding: "10px" }}
            >
              Login
            </button>
          </form>

          <div className="text-center mt-3">
            <small>
              Don't have an account?{" "}
              <a href="/register" className="text-warning text-decoration-none">
                Sign Up
              </a>
            </small>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
