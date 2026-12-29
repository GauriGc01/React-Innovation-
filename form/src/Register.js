import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const nameRegex = /^[A-Za-z ]{2,20}$/;
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const phoneRegex = /^9[78]\d{8}$/;

    if (!nameRegex.test(name.trim())) {
      setError("Name should be 2 to 20 letters");
      return;
    }
    if (!emailRegex.test(email.trim())) {
      setError("Enter a valid email");
      return;
    }
    if (!phoneRegex.test(phone.trim())) {
      setError("Phone must start with 98 or 97 and have 10 digits");
      return;
    }
    if (!gender) {
      setError("Select a gender");
      return;
    }

    setError("");
    const user = {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      gender,
    };
    navigate("/profile", { state: user });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="card">
      <h1>Register</h1>
      {error && <p className="error">{error}</p>}

      <input
        className="field"
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        className="field"
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        className="field"
        type="tel"
        placeholder="Phone"
        maxLength={10}
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <fieldset className="group">
        <legend>Gender</legend>
        {["male", "female"].map((g) => (
          <label key={g}>
            <input
              type="radio"
              name="gender"
              value={g}
              checked={gender === g}
              onChange={(e) => setGender(e.target.value)}
            />
            {g}
          </label>
        ))}
      </fieldset>

      <button type="submit" className="btn">Submit</button>
    </form>
  );
}