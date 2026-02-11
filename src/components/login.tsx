import React, { useState, ChangeEvent, FormEvent, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./login.css";

interface FormState {
  username: string;
  password: string;
}



const Login: React.FC = () => {
  const [form, setForm] = useState<FormState>({ username: "", password: "" });
  const [error, setError] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const navigate = useNavigate();
  const pageTitle = "BookNet - Login"

  useEffect(() => {
    document.title = pageTitle;
  })

  

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError(""); // Clear error on change
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.username.trim() || !form.password.trim()) {
      setError("Please enter both username and password");
      return;
    }

    try {
    const response = await fetch("http://localhost:4000/api/login", {
      method: "POST",
      headers: { 
        "Content-Type": "application/json"
      },
      credentials: "include",
      body: JSON.stringify({ username: form.username , password: form.password }),
    });

    const data = await response.json();

   if (response.ok) {
      console.log("Login successful");
      // Save user info/token in context or localStorage if needed here
      navigate("/");
    } else {
      setError(data.error || "Login failed");
    }
  } catch (err) {
    setError("Server error, please try again later");
  }
};

  return (
      <main className="loginPage">
      <div className="login-card">
        <h2 className="login-title">Welcome to BookNet</h2>
        <p className="login-subtitle">Log in to continue</p>
        <form onSubmit={handleSubmit}>
          <input
            autoComplete="username"
            type="text"
            name="username"
            placeholder="Username or Email"
            className="login-input"
            value={form.username}
            onChange={handleChange}
            required
          />

          <div >
            <input
              className="login-password-input"
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
            />
            <button
              type="button"
              tabIndex={0}
              onClick={() => setShowPassword(p => !p)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="password-toggle-button"
            >
              {showPassword ?  "visibility_off" : "visibility"}
            </button>
          </div>
          {error && <div className="login-error-password">{error}</div>} 
          <br />
          <button className="login-button" type="submit">
            LOGIN
          </button>
        </form>
        <hr />
        <div className="login-subtitle-footer">
          Don't have account?
          <br />
        </div>
          <Link to="/register" className="register-link-button">Create An Account</Link>
      </div>
      </main>
  );
};

export default Login;
