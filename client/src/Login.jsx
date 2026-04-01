import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {
    const [form, setForm] = useState({
        useremail: "",
        userpassword: ""
    })
    const nav = useNavigate()

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const res = await axios.post(`${import.meta.env.VITE_API_URL}/login`, form);
            alert(res.data.message)
            localStorage.setItem("token", res.data.token)
            setForm({
                "useremail": "",
                "userpassword": ""
            })
            nav('/admin')
        } catch (error) {
            console.log(error);
        }
    }

    // const handleSubmit = async (e) => {
    //     e.preventDefault();
    //     try {
    //         const res = await axios.post(
    //             'http://127.0.0.1:3000/api/login',
    //             form,
    //             {
    //                 headers: { 'Content-Type': 'application/json' },
    //                 validateStatus: function (status) {
    //                     // Accept all status codes as "successful"
    //                     return status >= 200 && status < 600;
    //                 }
    //             }
    //         );

    //         // Now all responses, even 400/404, come here
    //         console.log(res.data); // your backend JSON
    //         alert(res.data.message);

    //         if (res.status === 200) {
    //             // Success case
    //             localStorage.setItem("token", res.data.token);
    //             setForm({ useremail: "", userpassword: "" });
    //             // redirect if needed
    //         }

    //     } catch (error) {
    //         // Only network errors or real exceptions come here
    //         console.log("Network or unexpected error:", error.message);
    //     }
    // }
    return (
        <div
            style={{
                height: "100vh",
                background: "#f4f6f8",
                padding: "20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
            }}
        >
            <div
                style={{
                    maxWidth: "400px",
                    margin: "0 auto 30px auto",
                    background: "#fff",
                    padding: "20px",
                    borderRadius: "10px",
                    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
                }}
            >
                <h2 style={{ textAlign: "center", marginBottom: "15px" }}>
                    Sign In
                </h2>

                <form
                    onSubmit={handleSubmit}
                >
                    {/* Email */}
                    <input
                        type="email"
                        name="useremail"
                        placeholder="Enter Email"
                        value={form.useremail}
                        onChange={handleChange}
                        required
                        style={{
                            width: "95%",
                            padding: "10px",
                            marginBottom: "15px",
                            borderRadius: "5px",
                            border: "1px solid #ccc",
                        }}
                    />

                    {/* Password */}
                    <input
                        type="password"
                        name="userpassword"
                        placeholder="Enter Password"
                        value={form.userpassword}
                        onChange={handleChange}
                        required
                        style={{
                            width: "95%",
                            padding: "10px",
                            marginBottom: "20px",
                            borderRadius: "5px",
                            border: "1px solid #ccc",
                        }}
                    />

                    {/* Button */}
                    <button
                        type="submit"
                        style={{
                            width: "100%",
                            padding: "10px",
                            background: "#4CAF50",
                            color: "#fff",
                            border: "none",
                            borderRadius: "5px",
                            cursor: "pointer",
                            fontSize: "16px",
                        }}
                    >
                        LogIn
                    </button>
                </form>
                <p style={{
                    marginTop: "10px",
                    textAlign: "center",
                    fontSize: "14px",
                }}>
                    Don’t have an account?{" "}
                    <span style={{
                        color: "#007bff",
                        cursor: "pointer",
                        fontWeight: "bold",
                    }} onClick={() => nav('/signup')}>
                        SignUp
                    </span>
                </p>
            </div>
        </div>
    )
}

export default Login