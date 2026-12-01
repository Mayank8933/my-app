"use client";

import axios from "axios";
import { useState } from "react";

export default function PostPage() {

  const [id, setId] = useState("1");
  const [name, setName] = useState("Rahul");
  const [email, setEmail] = useState("rahul@gmail.com");
  const [result, setResult] = useState<any>(null);

  const handledelete = async () => {
    try {
      const response = await axios.delete(
        "https://jsonplaceholder.typicode.com/posts/1",
        {
          data: {
            id: Number(id),
            title: name,
            body: email,
            userId: 1
          }
        }
      );

      setResult(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="p-8 max-w-md mx-auto">

      <h1 className="text-2xl font-bold mb-5">
        delete User Data
      </h1>

      <input
        className="border p-2 w-full mb-3"
        value={id}
        onChange={(e) => setId(e.target.value)}
        placeholder="Enter ID"
      />

      <input
        className="border p-2 w-full mb-3"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter Name"
      />

      <input
        className="border p-2 w-full mb-3"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter Email"
      />

      <button
        onClick={handledelete}
        className="bg-green-600 text-white px-5 py-2 rounded"
      >
        Delete Data
      </button>

      {result && (
        <div className="mt-5 border p-3">
          <h2 className="font-bold">Deleted Response</h2>
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}

    </div>
  );
}