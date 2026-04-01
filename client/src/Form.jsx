import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'

const Form = () => {
    const { id } = useParams()
    const token = localStorage.getItem("token")
    const [form, setForm] = useState({
        username: "",
        useremail: "",
        userpassword: ""
    })
    const nav = useNavigate()

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_API_URL}/user/${id}`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                })
                setForm({
                    username: res.data.data.username,
                    useremail: res.data.data.useremail,
                    userpassword: res.data.data.userpassword
                })
            } catch (error) {
                console.log(error);
            }
        }
        fetchData()
    }, [id, token])

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            await axios.put(`${import.meta.env.VITE_API_URL}/user/${id}`, form, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            alert("Successfully Update Data")

            setForm({
                username: "",
                useremail: "",
                userpassword: ""
            })
            nav('/admin')
        } catch (error) {
            console.log(error);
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
                    Edit Data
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

export default Form