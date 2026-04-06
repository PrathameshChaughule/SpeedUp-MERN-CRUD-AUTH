import React from "react";
import { useNavigate } from "react-router-dom";

const Unauthorized = () => {
    const navigate = useNavigate();

    const styles = {
        container: {
            height: "100vh",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "#f8f9fa",
            fontFamily: "Arial, sans-serif",
            textAlign: "center",
        },
        heading: {
            fontSize: "80px",
            fontWeight: "bold",
            color: "#dc3545",
            margin: "0",
        },
        subHeading: {
            fontSize: "24px",
            margin: "10px 0",
            color: "#333",
        },
        text: {
            fontSize: "16px",
            color: "#666",
            marginBottom: "20px",
        },
        button: {
            padding: "10px 20px",
            fontSize: "16px",
            border: "none",
            borderRadius: "5px",
            backgroundColor: "#007bff",
            color: "#fff",
            cursor: "pointer",
        },
    };

    return (
        <div style={styles.container}>
            <h1 style={styles.heading}>401</h1>
            <h2 style={styles.subHeading}>Unauthorized Access</h2>
            <p style={styles.text}>
                You do not have permission to view this page.
            </p>
            <button style={styles.button} onClick={() => navigate("/")}>
                Go to Home
            </button>
        </div>
    );
};

export default Unauthorized;