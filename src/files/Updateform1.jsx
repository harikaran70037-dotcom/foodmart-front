import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import { Link } from 'react-router-dom';
import { FiEdit } from 'react-icons/fi';

const Updateform1 = () => {

  const [ProductItems, setProductsItems] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:7002/getin')
      .then((res) => {
        setProductsItems(res.data || []);
      })
      .catch((err) => {
        console.error(err);
        toast.error("Failed to fetch data");
      });
  }, []);

  const DeleteItems = (id) => {
    if (!window.confirm("Are you sure you want to delete?")) return;

    axios.delete(`http://localhost:7002/getid/${id}`)
      .then(() => {
        toast.success('Deleted successfully');

        setProductsItems((prev) =>
          prev.filter((item) => item._id !== id)
        );
      })
      .catch((err) => {
        console.error(err);
        toast.error("Delete failed");
      });
  };

  // STYLES (UNCHANGED)
  const containerStyle = {
    padding: "30px",
    backgroundColor: "#f5f7fa",
    minHeight: "100vh"
  };

  const cardStyle = {
    backgroundColor: "#fff",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    padding: "20px"
  };

  const tableStyle = {
    width: "100%",
    borderCollapse: "collapse",
    textAlign: "center"
  };

  const thStyle = {
    backgroundColor: "#2c3e50",
    color: "#fff",
    padding: "12px",
    fontSize: "14px"
  };

  const tdStyle = {
    padding: "10px",
    borderBottom: "1px solid #eee",
    fontSize: "14px"
  };

  const imgStyle = {
    width: "80px",
    height: "60px",
    objectFit: "cover",
    borderRadius: "6px"
  };

  const deleteBtn = {
    backgroundColor: "#e74c3c",
    color: "#fff",
    border: "none",
    padding: "6px 10px",
    borderRadius: "6px",
    cursor: "pointer",
    marginRight: "5px"
  };

  const editBtn = {
    backgroundColor: "#3498db",
    color: "#fff",
    border: "none",
    padding: "6px 10px",
    borderRadius: "6px",
    cursor: "pointer"
  };

  return (
    <div style={containerStyle}>
      <ToastContainer />

      <div style={cardStyle}>
        <h2 style={{ marginBottom: "20px", color: "#333" }}>
          Product Dashboard
        </h2>

        <p>Total Items: {ProductItems.length}</p>

        <table style={tableStyle}>

          <thead>
            <tr>
              <th style={thStyle}>Name</th>
              <th style={thStyle}>Description</th>
              <th style={thStyle}>Image</th>
              <th style={thStyle}>Price</th>
              <th style={thStyle}>Qty</th>
              <th style={thStyle}>Password</th>
              <th style={thStyle}>Date</th>
              <th style={thStyle}>Email</th>
              <th style={thStyle}>Category</th>
              <th style={thStyle}>Terms</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {ProductItems.length === 0 ? (
              <tr>
                <td colSpan="11">No Data Found</td>
              </tr>
            ) : (
              ProductItems.map((Item) => (
                <tr key={Item._id}>

                  <td style={tdStyle}>{Item.name}</td>
                  <td style={tdStyle}>{Item.des}</td>

                  <td style={tdStyle}>
                    <img src={Item.img} style={imgStyle} alt='' />
                  </td>

                  <td style={tdStyle}>₹{Item.price}</td>
                  <td style={tdStyle}>{Item.quantity}</td>
                  <td style={tdStyle}>{Item.password}</td>
                  <td style={tdStyle}>{Item.date}</td>
                  <td style={tdStyle}>{Item.email}</td>
                  <td style={tdStyle}>{Item.category}</td>
                  <td style={tdStyle}>{Item.terms ? "✔️" : "❌"}</td>

                  <td style={tdStyle}>
                    <button
                      style={deleteBtn}
                      onClick={() => DeleteItems(Item._id)}
                    >
                      Delete
                    </button>
                   

                    <Link to={`/edit/${Item._id}`}>
                      <button style={editBtn}>
                        <FiEdit />
                      </button>
                    </Link>
                  </td>

                </tr>
              ))
            )}
          </tbody>

        </table>
      </div>
    </div>
  )
}

export default Updateform1;