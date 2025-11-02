import React from "react";

function OrderTable({ orders, onUpdate, onDelete }) {
  return (
    <table className="order-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Customer</th>
          <th>Product</th>
          <th>Quantity</th>
          <th>Date</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {orders.map((o) => (
          <tr key={o.id}>
            <td>{o.id}</td>
            <td>{o.customer}</td>
            <td>{o.product}</td>
            <td>{o.quantity}</td>
            <td>{o.date}</td>
            <td>{o.status}</td>
            <td>
              <button onClick={() => onUpdate(o.id, o.status === "Pending" ? "Completed" : "Pending")}>Update</button>
              <button onClick={() => onDelete(o.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default OrderTable;
