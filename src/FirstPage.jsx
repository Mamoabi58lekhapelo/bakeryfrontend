// FirstPage.jsx
import React from "react";

function FirstPage({ setPage }) {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🍰 Welcome to Sweet Crust Bakery 🍰</h1>
      <p style={styles.subtitle}>Manage your orders easily and efficiently!</p>
      <button style={styles.button} onClick={() => setPage("home")}>
        Register / Login
      </button>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "150px",
  },
  title: {
    fontSize: "2.5rem",
    color: "#d63384", // deep pink
    marginBottom: "20px",
  },
  subtitle: {
    fontSize: "1.2rem",
    marginBottom: "30px",
    color: "#ff69b4",
  },
  button: {
    padding: "12px 30px",
    fontSize: "1rem",
    borderRadius: "12px",
    backgroundColor: "#ff69b4",
    color: "white",
    border: "none",
    cursor: "pointer",
    transition: "background 0.3s",
  },
};

export default FirstPage;
