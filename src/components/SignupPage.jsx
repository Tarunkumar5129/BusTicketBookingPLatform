import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ObjectId } from 'bson';

function SignupPage() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSignUp = async () => {
    const id = new ObjectId().toString();
    try {
      const newUser = {
        id,
        name,
        email,
        username,
        password
      };

      const response = await axios.post('http://localhost:5173/api/User', newUser);

      if (response.status === 201) {
        navigate('/');
      } else {
        setError('Registration failed. Try again.');
      }
    } catch (err) {
      console.error('Signup error:', err.message);
    }
  };

  const handleLogin = () => {
    navigate('/');
  };

  return (
    <div className="login-container"   style={{
    backgroundImage: `url('/sign-up.png')`,
    backgroundSize: `cover`,
    backgroundPosition: `center`,
    backgroundRepeat: `no-repeat`,
    minHeight: `100vh`,
    paddingTop: `40px`
  }}>
     

      <div className="login-box">
        <h2>SignUp</h2>

        <input 
          className="login-input"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input 
          className="login-input"
          placeholder="Enter your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input 
          className="login-input"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input 
          className="login-input"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p style={{ color: 'red' }}>{error}</p>}

        <button className="login-button" onClick={handleSignUp}>Register</button>

        <div className="signup" onClick={handleLogin}>
          <h2>Already Having an Account?</h2>
        </div>
      </div>
    </div>
  );
}

export default SignupPage;
