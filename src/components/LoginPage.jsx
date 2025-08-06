import React, { useState} from 'react';
import { useDispatch} from 'react-redux';
import axios from 'axios';
import { login } from '../redux/userSlice';
import { useNavigate } from 'react-router-dom';
import '../styles/LoginPage.css'

function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  

const handleLogin = async () => {
  try {
    const response = await axios.post('http://localhost:5173/api/User/login', {
      username,
      password,
    });

    const data = response.data;
    localStorage.setItem('user', JSON.stringify(data));
    dispatch(login(data));
    navigate('/dashboard');
  } catch (err) {
    console.log('Error during login:', err.response?.data?.message || err.message);
    setError(err.response?.data?.message || 'Login failed');
  }
};


const handlesignup = () =>{
navigate('/signup');
}

 return (
  <div className="login-container">
    <h1 className="app-title">Bus Booking Platform</h1>
    <div className="login-box">
      <h2>Login</h2>

      <input
        className="login-input"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      /><br />

      <input
        className="login-input"
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      /><br />
      {error && <p className="error-message">{error}</p>}
      <button className="login-button" onClick={handleLogin}>Login</button>
      <div className="signup" onClick={handlesignup} ><h2>New user?Click Here</h2></div>
    </div>
  </div>
);

}
export default LoginPage;
