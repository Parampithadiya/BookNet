import React, { useState, ChangeEvent, FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css"; // reuse the login styles, or customize separately
import "./signup.css";
import { useEffect } from "react";
import { add } from "date-fns";

interface FormState {
  firstName: string;
  lastName: string;
  contactNo: string;
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const Signup: React.FC = () => {
  const [form, setForm] = useState<FormState>({
    firstName: "",
    lastName: "",
    contactNo: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const navigate = useNavigate();

  const pageTitle = "BookNet - Signup"
  
  useEffect(() => {
    document.title = pageTitle;
  })

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const validateEmail = (email: string): boolean => {
    // basic email regex validation
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validateContactNo = (contactNo: string): boolean => {
    // basic contact number validation (10 digits)
     const re = /^[0-9]{10}$/;
    return re.test(contactNo);
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

     const { firstName, lastName, contactNo, username, email, password, confirmPassword } = form;

    if (!firstName.trim() || !lastName.trim() || !contactNo.trim() || !username.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
      setError("Please fill in all fields");
      return;
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long");
      return;
    }

    if (!validateContactNo(contactNo)) {
      setError("Please enter a valid 10-digit contact number");
      return;
    }
    try {

    const response = await fetch("http://localhost:4000/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        firstName: form.firstName,
        lastName: form.lastName,
        contactNo: form.contactNo,
        username: form.username,
        email: form.email,
        password: form.password,
        addresses: []
      }),
    });

    const data = await response.json();

   if (response.ok) {
      console.log("Signup successful:", data.message);
      navigate("/login");
    } else {
      setError(data.error || "Registration failed");
    }
  } catch (err) {
    setError("Server error, please try again later");
  }
  };

  return (
    <main className="loginPage">
    <div className="signup-card">
        <h2 className="login-title">Create your account</h2>
        <p className="login-subtitle">Fill the form below to sign up</p>

      <form onSubmit={handleSubmit} noValidate>
        <input
          onChange={handleChange}
            autoComplete="First Name"
            value={form.firstName}
            type="text"
            name="firstName"
            placeholder="First Name"
            className="register-Name"
        />
        <input
          onChange={handleChange}
            autoComplete="Last Name"
            type="text"
            value={form.lastName}
            name="lastName"
            placeholder="Last Name"
            className="register-Name" />              
        <input
            autoComplete="Contact Number"
            type="text"
            value={form.contactNo}
            onChange={handleChange}
            name="contactNo"
            placeholder="Contact Number"
            className="register-input"
        />  
        <input
          type="text"
          name="username"
          value={form.username}
          onChange={handleChange}
          placeholder="Username"
          className="register-input"
          autoComplete="username"
          required
        />
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          className="register-input"
          autoComplete="email"
          required
        />
        <div >
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Password"
            className="login-password-input"
            autoComplete="new-password"
            required
          />
          <button
            type="button"
            className="password-toggle-button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label="Toggle password visibility"
            title={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? "visibility_off" : "visibility"}
          </button>
        </div>
        <input
          type={showPassword ? "text" : "password"}
          name="confirmPassword"
          value={form.confirmPassword}
          onChange={handleChange}
          placeholder="Confirm Password"
          className="login-password-input"
          autoComplete="new-password"
          required
        />

        {error && <p className="login-error">{error}</p>}

        <button type="submit" className="signup-button">
          Sign Up
        </button>

        <div className="signup-subtitle-footer">
          Already have an account?{" "}
          <Link to="/login" className="register-link" style={{ color: "blue" }}>
            Login here
          </Link>
        </div>
      </form>
    </div>
    </main>

  );
};

export default Signup;
