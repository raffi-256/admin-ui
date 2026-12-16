
import React, { useState, useEffect } from "react";
import axios from "axios";

const Form = () => {
  // State email, password, dan goals
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [goals, setGoals] = useState({});

  // Fungsi login
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "https://jwt-auth-eight-neon.vercel.app/login",
        {
          email: email,
          password: password,
        }
      );

      console.log(response.data);

      // Simpan refreshToken ke localStorage
      localStorage.setItem("token", response.data.refreshToken);

      // Ambil data Goals setelah login
      await fetchGoals();

    } catch (error) {
      console.error(error);
    }
  };

  // Fungsi mengambil data Goals
  const fetchGoals = async () => {
    try {
      const token = localStorage.getItem("token");

      // Periksa apakah token tersedia
      if (!token) {
        return;
      }

      const response = await axios.get(
        "https://jwt-auth-eight-neon.vercel.app/goals",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log(response.data);

      // Simpan data Goals ke state
      setGoals(response.data.data[0] || {});

    } catch (error) {
      console.error(error);
    }
  };

  // useEffect dijalankan saat component pertama kali dirender
  useEffect(() => {
    fetchGoals();
  }, []);

  return (
    <div className="p-4">
      <form onSubmit={handleSubmit}>
        Email :
        <input
          type="text"
          id="email"
          name="email"
          className="border"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <br />

        Password :
        <input
          type="text"
          id="password"
          name="password"
          className="border"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <br />

        <input
          type="submit"
          value="send"
          className="bg-gray-200 p-2"
        />
      </form>

      <hr className="py-4" />

      Present amount : {goals.present_amount}
      <br />

      Target Amount : {goals.target_amount}
    </div>
  );
};

export default Form;
