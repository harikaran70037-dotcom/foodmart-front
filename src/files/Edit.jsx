import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';

const Edit = () => {

  const { id } = useParams();
  const [productsItems, setproductsItems] = useState({})

  useEffect(() => {
    fetch(`http://localhost:7002/getid/${id}`)
      .then((res) => res.json())
      .then((data) => setproductsItems(data))
  }, [id])

    const handleUpdate = (event) => {       
    event.preventDefault();                 
    const form = event.target;              
    const name = form.name.value;           
    const des = form.des.value;             
    const price = form.price.value;         
    const img = form.img.value;             
    const update = { name, des, price, img };

    fetch(`http://localhost:7002/edit/${id}`, {
      method: "PATCH",
      headers: {
        'content-type': 'application/json'
      },
      body: JSON.stringify(update),
    })
      .then((res) => res.json())
      .then(() => {
        toast.success("Successfully updated");
        window.location.href = "/form1";
      })
  }

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "#f4f6f8",
      fontFamily: "Arial, sans-serif"
    }}>
      <ToastContainer />

      <div style={{
        width: "400px",
        background: "#fff",
        padding: "25px",
        borderRadius: "10px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
      }}>

        <h2 style={{
          textAlign: "center",
          marginBottom: "20px",
          color: "#2c3e50"
        }}>
          Edit Product
        </h2>

        <form onSubmit={handleUpdate}>

          <div style={formGroup}>
            <label style={labelStyle}>Name</label>
            <input
              type="text"
              name="name"
              defaultValue={productsItems.name}
              style={inputStyle}
            />
          </div>

          <div style={formGroup}>
            <label style={labelStyle}>Image URL</label>
            <input
              type="text"
              name="img"
              defaultValue={productsItems.img}
              style={inputStyle}
            />
          </div>

          <div style={formGroup}>
            <label style={labelStyle}>Description</label>
            <input
              type="text"
              name="des"
              defaultValue={productsItems.des}
              style={inputStyle}
            />
          </div>

          <div style={formGroup}>
            <label style={labelStyle}>Price</label>
            <input
              type="number"
              name="price"
              defaultValue={productsItems.price}
              style={inputStyle}
            />
          </div>

          <button type="submit" style={{
            width: "100%",
            padding: "10px",
            background: "#3498db",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            fontSize: "16px",
            cursor: "pointer",
            marginTop: "10px"
          }}>
            Update
          </button>

        </form>
      </div>
    </div>
  )
}

// Reusable styles
const formGroup = {
  marginBottom: "15px",
  display: "flex",
  flexDirection: "column"
};

const labelStyle = {
  marginBottom: "5px",
  fontWeight: "bold",
  color: "#555"
};

const inputStyle = {
  padding: "8px",
  borderRadius: "5px",
  border: "1px solid #ccc",
  outline: "none"
};

export default Edit;