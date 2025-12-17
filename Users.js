import { useEffect, useState } from "react";
import api from "../services/api";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    FullName: "",
    Email: "",
    Password: "",
    Role: "User",
    IsActive: true
  });

  /* ======================
     LOAD USERS
  ====================== */
  const loadUsers = async () => {
    try {
      const res = await api.get("/users");
      setUsers(res.data);
    } catch {
      alert("Failed to load users");
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  /* ======================
     FORM HANDLING
  ====================== */
  const handleChange = e => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const resetForm = () => {
    setEditId(null);
    setForm({
      FullName: "",
      Email: "",
      Password: "",
      Role: "User",
      IsActive: true
    });
  };

  /* ======================
     ADD / UPDATE USER
  ====================== */
  const handleSubmit = async e => {
    e.preventDefault();

    try {
      if (editId) {
        // UPDATE USER
        await api.put(`/users/${editId}`, {
          FullName: form.FullName,
          Role: form.Role,
          IsActive: form.IsActive
        });
      } else {
        // ADD USER
        await api.post("/users", {
          FullName: form.FullName,
          Email: form.Email,
          Password: form.Password,
          Role: form.Role
        });
      }

      resetForm();
      loadUsers();
    } catch {
      alert("Error saving user");
    }
  };

  /* ======================
     EDIT USER
  ====================== */
  const handleEdit = u => {
    setEditId(u.Id);
    setForm({
      FullName: u.FullName,
      Email: u.Email,
      Password: "",
      Role: u.Role,
      IsActive: u.IsActive
    });
  };

  /* ======================
     RESET PASSWORD
  ====================== */
  const resetPassword = async id => {
    const pwd = prompt("Enter new password");
    if (!pwd) return;

    try {
      await api.put(`/users/${id}/reset-password`, {
        Password: pwd
      });
      alert("Password reset successful");
    } catch {
      alert("Failed to reset password");
    }
  };

  /* ======================
     DELETE USER
  ====================== */
  const deleteUser = async id => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      await api.delete(`/users/${id}`);
      loadUsers();
    } catch {
      alert("Failed to delete user");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>User Management</h2>

      {/* ADD / EDIT FORM */}
      <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <h3>{editId ? "Edit User" : "Add User"}</h3>

        <input
          name="FullName"
          placeholder="Full Name"
          value={form.FullName}
          onChange={handleChange}
          required
        />
        <br /><br />

        {!editId && (
          <>
            <input
              name="Email"
              placeholder="Email"
              value={form.Email}
              onChange={handleChange}
              required
            />
            <br /><br />

            <input
              type="password"
              name="Password"
              placeholder="Password"
              value={form.Password}
              onChange={handleChange}
              required
            />
            <br /><br />
          </>
        )}

        <select name="Role" value={form.Role} onChange={handleChange}>
          <option value="Admin">Admin</option>
          <option value="User">User</option>
        </select>
        <br /><br />

        {editId && (
          <label>
            <input
              type="checkbox"
              name="IsActive"
              checked={form.IsActive}
              onChange={handleChange}
            />
            Active
          </label>
        )}

        <br /><br />

        <button type="submit">
          {editId ? "Update User" : "Add User"}
        </button>

        {editId && (
          <button
            type="button"
            onClick={resetForm}
            style={{ marginLeft: 10 }}
          >
            Cancel
          </button>
        )}
      </form>

      <hr />

      {/* USERS LIST */}
      <table border="1" cellPadding="8" cellSpacing="0">
        <thead>
          <tr>
            <th>Full Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.Id}>
              <td>{u.FullName}</td>
              <td>{u.Email}</td>
              <td>{u.Role}</td>
              <td>{u.IsActive ? "Active" : "Disabled"}</td>
              <td>
                <button onClick={() => handleEdit(u)}>Edit</button>
                <button onClick={() => resetPassword(u.Id)}>Reset</button>
                <button
                  onClick={() => deleteUser(u.Id)}
                  style={{ color: "red" }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
