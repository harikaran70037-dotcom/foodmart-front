import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import { useEffect } from 'react';

const Updateform2 = () => {

    const { id } = useParams();
    const navigate = useNavigate();

   useEffect(() => {
    if (id) {
        axios.get(`http://localhost:7002/purches/${id}`)
            .then(res => {
                const data = res.data;

                setTimeout(() => {
                    const nameField = document.querySelector('[name="name"]');
                    if (nameField) nameField.value = data.name || "";

                    const imgField = document.querySelector('[name="img"]');
                    if (imgField) imgField.value = data.img || "";

                    const desField = document.querySelector('[name="des"]');
                    if (desField) desField.value = data.des || "";

                    const priceField = document.querySelector('[name="price"]');
                    if (priceField) priceField.value = data.price || "";

                    const passwordField = document.querySelector('[name="password"]');
                    if (passwordField) passwordField.value = data.password || "";

                    const dateField = document.querySelector('[name="date"]');
                    if (dateField) dateField.value = data.date || "";

                    const emailField = document.querySelector('[name="email"]');
                    if (emailField) emailField.value = data.email || "";

                    const categoryField = document.querySelector('[name="category"]');
                    if (categoryField) categoryField.value = data.category || "";

                    const termsField = document.querySelector('[name="terms"]');
                    if (termsField) termsField.checked = data.terms || false;

                }, 100);
            })
            .catch(() => {
                toast.error("Failed to load data");
            });
    }
}, [id]);

    const handleSubmit = (event) => {
        event.preventDefault();

        const form = event.target;

        const name = form.name.value;
        const img = form.img.value;
        const des = form.des.value;
        const price = form.price.value;
        const password = form.password.value;
        const date = form.date.value;
        const email = form.email.value;
        const category = form.category.value;
        const terms = form.terms.checked;

        const quantity = 1;

        if (
            name === "" || img === "" || des === "" || price === "" ||
            password === "" || date === "" || email === ""
        ) {
            toast.error('Fill all fields to upload product');
        } else {

            const data = {
                name, img, des, price, password, email, date,
                quantity, category, terms
            };

            const url = id
                ? `http://localhost:7002/purches/${id}`
                : 'http://localhost:7002/purches';

            const request = id
                ? axios.put(url, data)
                : axios.post(url, data);

            request
                .then(() => {
                    toast.success(id ? 'Updated successfully' : 'Added successfully');
                    form.reset();
                    navigate("/form1");
                })
                .catch(() => {
                    toast.error("Operation failed");
                });
        }
    }

    // STYLES (UNCHANGED)
    const inputStyle = {
        width: "100%",
        padding: "10px",
        marginTop: "5px",
        borderRadius: "6px",
        border: "1px solid #ccc",
        outline: "none",
        fontSize: "14px"
    };

    const labelStyle = {
        fontWeight: "600",
        color: "#333",
        fontSize: "14px"
    };

    return (
        <div style={{
            backgroundColor: "#f4f6f9",
            minHeight: "100vh",
            padding: "30px",
            fontFamily: "Arial, sans-serif"
        }}>

            <ToastContainer />

            <div style={{
                maxWidth: "500px",
                margin: "auto",
                backgroundColor: "#fff",
                padding: "25px",
                borderRadius: "10px",
                boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
            }}>

                <h2 style={{
                    textAlign: "center",
                    marginBottom: "20px",
                    color: "#2c3e50"
                }}>
                    {id ? "Edit Product" : "Product Upload"}
                </h2>

                <form onSubmit={handleSubmit}>

                    <div style={{ marginBottom: "15px" }}>
                        <label style={labelStyle}>Name</label>
                        <input type="text" name="name" style={inputStyle} />
                    </div>

                    <div style={{ marginBottom: "15px" }}>
                        <label style={labelStyle}>Password</label>
                        <input type="password" name="password" style={inputStyle} />
                    </div>

                    <div style={{ marginBottom: "15px" }}>
                        <label style={labelStyle}>Date</label>
                        <input type="date" name="date" style={inputStyle} />
                    </div>

                    <div style={{ marginBottom: "15px" }}>
                        <label style={labelStyle}>Email</label>
                        <input type="email" name="email" style={inputStyle} />
                    </div>

                    <div style={{ marginBottom: "15px" }}>
                        <label style={labelStyle}>Image URL</label>
                        <input type="text" name="img" style={inputStyle} />
                    </div>

                    <div style={{ marginBottom: "15px" }}>
                        <label style={labelStyle}>Description</label>
                        <textarea name="des" style={{ ...inputStyle, height: "80px" }}></textarea>
                    </div>

                    <div style={{ marginBottom: "15px" }}>
                        <label style={labelStyle}>Price</label>
                        <input type="number" name="price" style={inputStyle} />
                    </div>

                    <div style={{ marginBottom: "15px" }}>
                        <label style={labelStyle}>Category</label>
                        <select name="category" style={inputStyle}>
                            <option value="">Select</option>
                            <option value="food">Food</option>
                            <option value="snacks">Snacks</option>
                            <option value="Sweet">Sweet</option>
                            <option value="juice">Juice</option>
                            <option value="fruit">Fruit</option>
                            <option value="vegetables">Vegetables</option>
                        </select>
                    </div>

                    <div style={{ marginBottom: "15px" }}>
                        <label>
                            <input type="checkbox" name="terms" />
                            <span style={{ marginLeft: "5px" }}>Accept Terms</span>
                        </label>
                    </div>

                    <button type="submit" style={{
                        width: "100%",
                        padding: "12px",
                        backgroundColor: "#3498db",
                        color: "#fff",
                        border: "none",
                        borderRadius: "6px",
                        fontSize: "16px",
                        cursor: "pointer"
                    }}>
                        {id ? "Update Product" : "Submit"}
                    </button>

                </form>
            </div>
        </div>
    )
}

export default Updateform2;