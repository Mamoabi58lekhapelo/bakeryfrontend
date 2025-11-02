import React, { useState } from "react";

function OrderForm({ onAdd }) {
  const [order, setOrder] = useState({
    customer: "",
    product: "",
    quantity: "",
    date: "",
    status: "Pending",
  });

  const handleChange = (e) => {
    setOrder({ ...order, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!order.customer || !order.product || !order.quantity || !order.date) {
      alert("All fields are required!");
      return;
    }
    if (isNaN(order.quantity) || order.quantity <= 0) {
      alert("Quantity must be a positive number!");
      return;
    }
    onAdd(order);
    setOrder({ customer: "", product: "", quantity: "", date: "", status: "Pending" });
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input name="customer" placeholder="Customer Name" value={order.customer} onChange={handleChange} />
      <input name="product" placeholder="Product Ordered" value={order.product} onChange={handleChange} />
      <input name="quantity" placeholder="Quantity" value={order.quantity} onChange={handleChange} />
      <input name="date" type="date" value={order.date} onChange={handleChange} />
      <select name="status" value={order.status} onChange={handleChange}>
        <option>Pending</option>
        <option>Completed</option>
      </select>
      <button type="submit">Add Order</button>
    </form>
  );
}

export default OrderForm;
