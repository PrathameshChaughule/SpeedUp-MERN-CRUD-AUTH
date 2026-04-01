import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Dashboard = () => {
    const [users, setUsers] = useState([])
    const nav = useNavigate()
    const token = localStorage.getItem('token')

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_API_URL}/users`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                })
                setUsers(res.data.data)
            } catch (error) {
                console.log(error);
            }
        }
        fetchUser()
    }, [])

    const deleteData = async (id) => {
        try {
            await axios.delete(`${import.meta.env.VITE_API_URL}/user/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            setUsers(users.filter((val) => val._id !== id))
            alert("Data Successfully Deleted")
        } catch (error) {
            console.log(error);
        }
    }

    const logout = () => {
        localStorage.removeItem('token')
        nav('/')
    }
    return (
        <div
            style={{
                minHeight: "100vh",
                background: "#f4f6f8",
                padding: "20px",
            }}
        >
            <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
                User Dashboard
            </h1>
            <button onClick={logout} style={{ ...actionBtn, background: "#f136f4", position: "absolute", top: "50px", right: "50px", fontWeight: "bolder", fontSize: "18px" }}>
                LogOut
            </button>
            {/* User List Section */}
            <div style={{ maxWidth: "800px", margin: "0 auto" }}>
                {users.map((val, index) => (
                    <div key={index} style={cardStyle}>
                        <div>
                            <h3>{val.username}</h3>
                            <p>{val.useremail}</p>
                        </div>

                        <div>
                            <button onClick={() => nav(`/admin/editForm/${val._id}`)} style={{ ...actionBtn, background: "#2196F3" }}>
                                Edit
                            </button>
                            <button onClick={() => deleteData(val._id)} style={{ ...actionBtn, background: "#f44336" }}>
                                Delete
                            </button>
                        </div>
                    </div>
                ))}

            </div>
        </div>
    )
}

const cardStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#fff",
    padding: "15px",
    marginBottom: "10px",
    borderRadius: "8px",
    boxShadow: "0 0 5px rgba(0,0,0,0.1)",
};

const actionBtn = {
    padding: "8px 12px",
    marginLeft: "5px",
    border: "none",
    color: "#fff",
    borderRadius: "5px",
    cursor: "pointer",
};

export default Dashboard