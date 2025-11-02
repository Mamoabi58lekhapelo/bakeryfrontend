// Home.jsx
import React, { useState } from "react";

function Home({ setUser }) {
  const [page, setPage] = useState("login");
  const [form, setForm] = useState({ name: "", surname: "", email: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.surname || !form.email || !form.password) {
      alert("All fields are required!");
      return;
    }
    // Set the user to "logged in"
    setUser({ name: form.name, surname: form.surname, email: form.email });
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", textAlign: "center" }}>
      <h2>{page === "login" ? "Login" : "Register"}</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          name="surname"
          placeholder="Surname"
          value={form.surname}
          onChange={handleChange}
          required
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <button type="submit">{page === "login" ? "Login" : "Register"}</button>
      </form>

      <button
        onClick={() => setPage(page === "login" ? "register" : "login")}
        style={{ marginTop: "10px" }}
      >
        {page === "login" ? "Go to Register" : "Go to Login"}
      </button>
    </div>
  );
}

export default Home;
