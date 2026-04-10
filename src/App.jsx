import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  const addUser = () => {
    if (name.trim() === "") return;

    fetch("https://jsonplaceholder.typicode.com/users", {
      method: "POST",
      body: JSON.stringify({ name }),
      headers: {
        "Content-type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setUsers([...users, data]);
        setName("");
      });
  };

  const updateUser = (id) => {
    if (name.trim() === "") return;

    fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
      method: "PUT",
      body: JSON.stringify({ name }),
      headers: {
        "Content-type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((data) => {
        const updatedUsers = users.map((user) =>
          user.id === id ? { ...user, name: data.name } : user
        );
        setUsers(updatedUsers);
        setName("");
        setEditId(null);
      });
  };

  const deleteUser = (id) => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
      method: "DELETE",
    }).then(() => {
      setUsers(users.filter((user) => user.id !== id));
    });
  };

  return (
    <div className="container">
      <h2>CRUD</h2>

      {/* Input Section */}
      <div className="input-section">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter Name"
        />

        <button
          onClick={() => {
            if (editId) {
              updateUser(editId);
            } else {
              addUser();
            }
          }}
        >
          {editId ? "Update User" : "Add User"}
        </button>
      </div>

      <hr />

      {/* User List */}
      <div className="user-list">
        <h3>User List</h3>

        {users.map((user) => (
          <div key={user.id} className="user-item">
            <span>{user.name}</span>

            <div className="user-actions">
              <button onClick={() => deleteUser(user.id)}>Delete</button>

              <button
                onClick={() => {
                  setName(user.name);
                  setEditId(user.id);
                }}
              >
                Edit
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;