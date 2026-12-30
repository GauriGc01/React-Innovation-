import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Profile() {
  const { state: user } = useLocation();
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="card">
        <p>No profile data. Please register first.</p>
        <button className="btn" onClick={() => navigate("/")}>Go to Register</button>
      </div>
    );
  }

  return (
    <div className="card">
      <h1>User Profile</h1>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
      <p>Phone: {user.phone}</p>
      <p>Gender: {user.gender}</p>
      <button className="btn" onClick={() => navigate("/")}>Back</button>
    </div>
  );
}