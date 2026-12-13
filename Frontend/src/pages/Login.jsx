import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm((current) => ({ ...current, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(form.username.trim(), form.password);
      navigate(location.state?.from || "/menu", { replace: true });
    } catch (err) {
      setError(err.response?.status === 401
        ? "Invalid username or password."
        : "Login failed. Check that the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card auth">
      <h2>Restaurant Menu Management</h2>
      <h3>Login</h3>
      {location.state?.message && <p className="success">{location.state.message}</p>}
      <form onSubmit={handleSubmit}>
        <input name="username" placeholder="Username" value={form.username} onChange={handleChange} autoComplete="username" required />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} autoComplete="current-password" required />
        {error && <p className="error" role="alert">{error}</p>}
        <button type="submit" disabled={loading}>{loading ? "Logging in..." : "Login"}</button>
      </form>
      <p>Don't have an account? <Link to="/register">Register</Link></p>
    </div>
  );
}
