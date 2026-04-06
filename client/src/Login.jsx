import axios from 'axios'
import { jwtDecode } from 'jwt-decode'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = ({ setUser }) => {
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
            const res = await axios.post(`${import.meta.env.VITE_API_URL}/login`, form, {
                withCredentials: true
            });
            alert(res.data.message)
            const decoded = jwtDecode(res.data.token)
            setUser(decoded)
            localStorage.setItem("token", res.data.token)
            setForm({
                "useremail": "",
                "userpassword": ""
            })
            nav('/admin')
        } catch (error) {
            console.log(error.response.data);
            alert(error.response.data.message)
            setForm({
                "useremail": "",
                "userpassword": ""
            })
        }
    }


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