import React, { useState, useEffect } from "react";
import OrderForm from "./OrderForm";
import OrderTable from "./OrderTable";
import Home from "./Home";
import FirstPage from "./FirstPage";
import './App.css';
import { getOrders, addOrder, updateOrder, deleteOrder } from "./api";

function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("first");
  const [orders, setOrders] = useState([]);

  // Fetch orders from backend
  const fetchOrders = async () => {
    try {
      const response = await getOrders();
      setOrders(response.data);
    } catch (err) {
      console.error("Error fetching orders:", err);
    }
  };

  useEffect(() => {
    if (user) {
      fetchOrders();
    }
  }, [user]); // fetch orders only after login

  const handleAdd = async (order) => {
    await addOrder(order);
    fetchOrders();
  };

  const handleUpdate = async (id, status) => {
    await updateOrder(id, status);
    fetchOrders();
  };

  const handleDelete = async (id) => {
    await deleteOrder(id);
    fetchOrders();
  };

  return (
    <div className="container">
      {/* First page */}
      {page === "first" && <FirstPage setPage={setPage} />}

      {/* Home (login/register) */}
      {page === "home" && !user && <Home setUser={setUser} />}

      {/* Orders */}
      {user && (
  <div style={{ textAlign: "center" }}>
    <h1>💗 Welcome, {user.name} {user.surname}! 💗</h1>
    <OrderForm onAdd={handleAdd} />
    <OrderTable orders={orders} onUpdate={handleUpdate} onDelete={handleDelete} />
    <button
      onClick={() => { setUser(null);
            setPage("first");
             }}
            style={{
              marginTop: "20px",
              padding: "10px 20px",
              borderRadius: "8px",
              backgroundColor: "#ff69b4",
              color: "white",
              border: "none",
              cursor: "pointer",
            }}
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
}

export default App;

