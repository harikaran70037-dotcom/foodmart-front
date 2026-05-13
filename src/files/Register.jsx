import React, { useState } from 'react';
import { register } from './Auth';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
  const [username, setusername] = useState('');
  const [password, setpassword] = useState('');
  const [error, seterror] = useState('');
  const [success, setsuccess] = useState('');
  
  const navigate = useNavigate();
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    try{
      await register(username, password);
      setsuccess('Registered Successfully');
      seterror('');
      navigate('/login');
    } catch (err) {
      console.log(err);
      seterror('Registration Failed');
      setsuccess('');
    }
  };

  // Styles
  const page = {
    display: 'flex',
    height: '100vh',
    fontFamily: 'Arial',
  };

  const left = {
    flex: 1,
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    color: '#fff',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    padding: '60px',
  };

  const right = {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: '#f4f6f8',
  };

  const formBox = {
    width: '350px',
    background: '#fff',
    padding: '30px',
    borderRadius: '12px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
  };

  const input = {
    width: '100%',
    padding: '10px',
    margin: '10px 0',
    borderRadius: '8px',
    border: '1px solid #ccc',
  };

  const button = {
    width: '100%',
    padding: '10px',
    background: '#667eea',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
  };

  const link = {
    color: '#667eea',
    textDecoration: 'none',
    fontWeight: 'bold',
  };

  return (
    <div style={page}>
      {/* LEFT SIDE */}
      <div style={left}>
        <h1>Welcome 👋</h1>
        <p>Create your account and start your journey with us.</p>
        <ul>
          <li>✔ Secure Login</li>
          <li>✔ Fast Performance</li>
          <li>✔ Easy Access</li>
        </ul>
      </div>

      {/* RIGHT SIDE */}
      <div style={right}>
        <div style={formBox}>
          <h2>Create Account</h2>

          <form onSubmit={handleSubmit}>
            <input
              style={input}
              type="text"
              value={username}
              onChange={(e) => setusername(e.target.value)}
              placeholder="Username"
              required
            />

            <input
              style={input}
              type="password"
              value={password}
              onChange={(e) => setpassword(e.target.value)}
              placeholder="Password"
              required
            />

            <button style={button} type="submit">
              Register
            </button>

            {success && <p style={{ color: 'green' }}>{success}</p>}
            {error && <p style={{ color: 'red' }}>{error}</p>}
          </form>

          <p style={{ marginTop: '10px' }}>
            Already have account? <Link style={link} to="/login">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;