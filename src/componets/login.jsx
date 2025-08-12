// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom'; 
import '../style/login.scss'; 
import { IoIosFingerPrint } from 'react-icons/io';
import Link from 'next/link';
export const metadata={
    title:"dinmor"
};
function Login() {
    // const [name, setName] = useState('');
    // const [visible, setVisible] = useState(false);
    // const [password, setPassword] = useState('');
    // const navigate = useNavigate();

    // useEffect(() => {
    //     const timer = setTimeout(() => {
    //         setVisible(true);
    //     }, 3000); 

    //     return () => clearTimeout(timer);
    // }, []);

    // const handleSubmit = (e) => {
    //     e.preventDefault();
    //     if (!name || !password) {
    //         alert("Please fill out all fields.");
    //         return;
    //     }

    //     const booked = JSON.parse(localStorage.getItem('bookers')) || [];
    //     booked.push({ email: name, password });
    //     localStorage.setItem('sponsors', JSON.stringify(booked));
    //     localStorage.removeItem("totalPrice");

    //     setName('');
    //     setPassword('');


    //     navigate('/onboarding');
    // };

    return (
        <>
            {/* <h1 className={`${visible ? 'fade-in' : 'fade-out'}`}>Login</h1> */}
            <div className="checkout-container">
                <form className={`payment-details splash-screen $`} >
                    {/* <label htmlFor="username">Username</label>
                    <input
                        id="username"
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

                    <label htmlFor="password">Password</label>
                    <input
                        id="password"
                        type="password"
                        name="password"
                        placeholder="****"
                        maxLength="16"
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <button  className="pay-btn button" type="submit">
                        Login
                    </button> */}
                    <Link href={"https://accounts.spotify.com/authorize?"
                        + `response_type=code`
                    +`&client_id=${process.env.CLIENT_ID}`
                    +`&scope=user-read-private%20user-read-email`
                    +`&redirect_uri=${process.env.CALLBACK_URL}`
                    }>login med spotify </Link>
                    <IoIosFingerPrint className='svg' />
                </form>
            </div>
        </>
    );
}

export default Login;


