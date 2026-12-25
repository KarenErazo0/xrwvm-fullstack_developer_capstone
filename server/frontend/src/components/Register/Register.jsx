import React, { useState } from "react";
import "./Register.css";
import user_icon from "../assets/person.png";
import email_icon from "../assets/email.png";
import password_icon from "../assets/password.png";
import Header from "../Header/Header";

const Register = () => {
  const [form, setForm] = useState({
    userName: "", firstName: "", lastName: "", email: "", password: ""
  });
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const register = async (e) => {
    e.preventDefault();
    const res = await fetch(window.location.origin + "/djangoapp/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const json = await res.json();
    if (json.status === "Authenticated") {
      sessionStorage.setItem("username", json.userName);
      window.location.href = window.location.origin;
    } else {
      alert("That username is already registered.");
    }
  };

  const fields = [
    ["userName", "Username", "text", user_icon],
    ["firstName", "First Name", "text", user_icon],
    ["lastName", "Last Name", "text", user_icon],
    ["email", "Email", "email", email_icon],
    ["password", "Password", "password", password_icon],
  ];

  return (
    <div>
      <Header />
      <div className="register_container">
        <span className="header">Sign Up</span>
        <form onSubmit={register}>
          <div className="inputs">
            {fields.map(([name, label, type, icon]) => (
              <div className="input" key={name}>
                <img src={icon} className="img_icon" alt={label} />
                <input type={type} name={name} placeholder={label}
                  className="input_field" onChange={change} required />
              </div>
            ))}
          </div>
          <div className="submit_panel">
            <input className="submit" type="submit" value="Register" />
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;