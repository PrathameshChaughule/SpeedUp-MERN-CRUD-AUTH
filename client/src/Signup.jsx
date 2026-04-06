import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Signup = () => {
    const [form, setForm] = useState({
        username: "",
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
            await axios.post(`${import.meta.env.VITE_API_URL}/signup`, form);
            alert("Successfully Added Data")

            setForm({
                username: "",
                useremail: "",
                userpassword: ""
            })
            nav('/')
        } catch (error) {
            console.log(error.response.data);
            alert(error.response.data.message)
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
                    Sign Up
                </h2>

                <form
                    onSubmit={handleSubmit}
                >

                    {/* Name */}
                    <input
                        type="text"
                        name="username"
                        placeholder="Enter Name"
                        value={form.username}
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
                        Register
                    </button>
                </form>
                <p style={{
                    marginTop: "10px",
                    textAlign: "center",
                    fontSize: "14px",
                }}>
                    Already have an account?{" "}
                    <span style={{
                        color: "#007bff",
                        cursor: "pointer",
                        fontWeight: "bold",
                    }} onClick={() => nav('/')}>
                        Login
                    </span>
                </p>
            </div>
        </div>
    )
}

export default Signup