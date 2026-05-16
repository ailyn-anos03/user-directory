import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!response.ok) {
          throw new Error("Network response was not ok");
        }

        const data = await response.json();

        setUsers(data.slice(0, 5)); // first 5 users
        setLoading(false);
      } catch (err) {
        setError(true);
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return <p className="message">Loading users...</p>;
  }

  if (error) {
    return <p className="message error">Failed to fetch users.</p>;
  }

  return (
    <div className="container">
      <h1>User List</h1>

      {users.map((user) => (
        <div key={user.id} className="card">
          <h3>{user.name}</h3>
          <p>Email: {user.email}</p>
          <p>Company: {user.company.name}</p>
        </div>
      ))}
    </div>
  );
}

export default App;