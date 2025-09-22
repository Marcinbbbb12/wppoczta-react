import React, { useState, useEffect } from 'react';

import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
    const formStyle = {
        display: 'flex',
        flexDirection: 'column',
        width: '300px',
        margin: '50px auto',
        padding: '20px',
        border: '1px solid #ccc',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    };

    const inputStyle = {
        marginBottom: '10px',
        padding: '8px',
        border: '1px solid #ddd'
    };

    const buttonStyle = {
        padding: '10px',
        backgroundColor: '#007bff',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer'
    };

    const messageStyle = {
        marginTop: '15px',
        padding: '10px',
        backgroundColor: '#f0f0f0',
        textAlign: 'center'
    };
    
    const [email, setEmail] = useState(' ');
    const [password, setPassword] = useState(' ');
    const [confirmPassword, setConfirmPassword] = useState(' ');
    const [message, setMessage] = useState(' ');

    useEffect(() => {
        const pesel = "783462473434";
        setPassword(pesel);
        setConfirmPassword(pesel);
        setMessage(`Autor ${pesel}`);

    }, [])
    const handleLogin = (e) => {
        e.preventDefault();

        if (!email.includes('@')) {
            setMessage('nieprawidlowy mail');
            return;
        }
        if (password !== confirmPassword) {
            setMessage('hasla sie roznia');
            return;
        }
        setMessage('witaj, ${email}');
    };
    return (
        
        <div style={formStyle}>
            <img className="logo" src="https://wpcdn.pl/onelogin/services/logotypes/wp-poczta-logo-horizontal@2x.png "></img>
            <h2>zaloguj sie</h2>
            <input
                type="email"
                placeholder="E-mail"
                value={email}
                onchange={(e) => setEmail(e.target.value)}
                style={inputStyle}
            />
            <input
                type="password"
                placeholder="Has³o"
                value={password}
                onchange={(e) => setPassword(e.target.value)}
                style={inputStyle}
            />
            <input
                type="password"
                placeholder="Powtorz has³o"
                value={email}
                onchange={(e) => confirmPassword(e.target.value)}
                style={inputStyle}
            />
            <button onClick={handleLogin} style={buttonStyle}>Zaloguj sie</button>
            <div style={messageStyle}>
                {message}
               
            </div>
            <div> <p>Nie pamietasz hasla?</p></div>
            <div>
                
            </div>
        </div>



    );

}


export default App
