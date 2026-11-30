"use client";

import { useState } from "react";
import axios from "axios";

export default function Post() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [result, setResult] = useState<any>(null);

  const handleSubmit = async () => {
    try {
      const response = await axios.post("/API", {
        name,
        email
      });

      setResult(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="p-10">

      <input
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <button onClick={handleSubmit}>
        Submit
      </button>

      {result && (
        <div>
          <h2>{result.message}</h2>
          <p>Name: {result.data.name}</p>
          <p>Email: {result.data.email}</p>
        </div>
      )}

    </div>
  );
}