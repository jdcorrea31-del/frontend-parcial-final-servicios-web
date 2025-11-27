import { useState } from "react";
import axios from "axios";

export function Register() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:3001/api/register", formData);
      alert("Usuario registrado correctamente");
      console.log(response.data);
    } catch (error) {
      console.error(error);
      alert("Error al registrar usuario");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px", width: "300px" }}>
      <input 
        name="username" 
        placeholder="Usuario" 
        onChange={handleChange} 
        required
      />

      <input 
        name="email" 
        type="email" 
        placeholder="Email" 
        onChange={handleChange} 
        required
      />

      <input 
        type="password" 
        name="password" 
        placeholder="Contraseña" 
        onChange={handleChange} 
        required
      />

      <button type="submit">Registrar</button>
    </form>
  );
}
