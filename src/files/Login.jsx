import { useState } from 'react';
import { login } from './Auth';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const [username, setusername] = useState('');
  const [password, setpassword] = useState('');
  const [error, seterror] = useState('');
  const [success, setsuccess] = useState('');

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(username, password);
      alert('Login successful');

      setusername('');
      setpassword('');
      setsuccess('Successfully Logged In');
      seterror('');
      navigate('/');
    } catch (err) {
      console.log('Login Error', err);
      seterror('Login Failed');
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
    background: 'linear-gradient(135deg, #764ba2, #667eea)',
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
    background: '#764ba2',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
  };
  
  const link = {
    color: '#764ba2',
    textDecoration: 'none',
    fontWeight: 'bold',
  };

  return (
    <div style={page}>
      {/* LEFT SIDE */}
      <div style={left}>
        <h1>Welcome Back 👋</h1>
        <p>Login to continue your journey with us.</p>

        <ul>
          <li>✔ Secure Access</li>
          <li>✔ Fast Login</li>
          <li>✔ Protected Data</li>
        </ul>
      </div>

      {/* RIGHT SIDE */}
      <div style={right}>
        <div style={formBox}>
          <h2>Login</h2>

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
              Login
            </button>

            {success && <p style={{ color: 'green' }}>{success}</p>}
            {error && <p style={{ color: 'red' }}>{error}</p>}
          </form>
          

          <p style={{ marginTop: '10px' }}>
            Don’t have an account?{' '}
            <Link style={link} to="/register">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;