import { useEffect, useState } from "react";
import api from "../services/api";

export default function Vendors() {
  const [vendors, setVendors] = useState([]);
  const [form, setForm] = useState({
    CompanyName: "",
    Phone: "",
    Email: "",
    CompanyProfile: ""
  });
  const [editId, setEditId] = useState(null);

  const role = localStorage.getItem("role");

  const loadVendors = async () => {
    const res = await api.get("/vendors");
    setVendors(res.data);
  };

  useEffect(() => {
    loadVendors();
  }, []);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ADD or UPDATE
  const handleSubmit = async e => {
    e.preventDefault();

    if (!form.CompanyName) {
      alert("Company Name is required");
      return;
    }

    try {
      if (editId) {
        // UPDATE
        await api.put(`/vendors/${editId}`, {
          ...form,
          IsActive: 1
        });
        alert("Vendor updated successfully");
      } else {
        // ADD
        await api.post("/vendors", form);
        alert("Vendor added successfully");
      }

      setForm({
        CompanyName: "",
        Phone: "",
        Email: "",
        CompanyProfile: ""
      });
      setEditId(null);
      loadVendors();
    } catch {
      alert("Error saving vendor");
    }
  };

  // EDIT BUTTON CLICK
  const handleEdit = vendor => {
    setEditId(vendor.Id);
    setForm({
      CompanyName: vendor.CompanyName || "",
      Phone: vendor.Phone || "",
      Email: vendor.Email || "",
      CompanyProfile: vendor.CompanyProfile || ""
    });
  };

  // DELETE BUTTON CLICK
  const handleDelete = async id => {
    if (!window.confirm("Are you sure you want to delete this vendor?"))
      return;

    try {
      await api.delete(`/vendors/${id}`);
      alert("Vendor deleted");
      loadVendors();
    } catch {
      alert("Error deleting vendor");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Vendors</h2>

      {/* ADD / EDIT FORM – ADMIN ONLY */}
      {role === "Admin" && (
        <form onSubmit={handleSubmit} style={{ marginBottom: 30 }}>
          <h3>{editId ? "Edit Vendor" : "Add Vendor"}</h3>

          <input
            name="CompanyName"
            placeholder="Company Name"
            value={form.CompanyName}
            onChange={handleChange}
          /><br /><br />

          <input
            name="Phone"
            placeholder="Phone"
            value={form.Phone}
            onChange={handleChange}
          /><br /><br />

          <input
            name="Email"
            placeholder="Email"
            value={form.Email}
            onChange={handleChange}
          /><br /><br />

          <textarea
            name="CompanyProfile"
            placeholder="Company Profile"
            value={form.CompanyProfile}
            onChange={handleChange}
          /><br /><br />

          <button type="submit">
            {editId ? "Update Vendor" : "Add Vendor"}
          </button>

          {editId && (
            <button
              type="button"
              onClick={() => {
                setEditId(null);
                setForm({
                  CompanyName: "",
                  Phone: "",
                  Email: "",
                  CompanyProfile: ""
                });
              }}
              style={{ marginLeft: 10 }}
            >
              Cancel
            </button>
          )}
        </form>
      )}

      <hr />

      {/* VENDOR LIST */}
      <h3>Vendor List</h3>

      <table border="1" cellPadding="8" cellSpacing="0">
        <thead>
          <tr>
            <th>Company</th>
            <th>Phone</th>
            <th>Email</th>
            <th>Profile</th>
            {role === "Admin" && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {vendors.map(v => (
            <tr key={v.Id}>
              <td>{v.CompanyName}</td>
              <td>{v.Phone}</td>
              <td>{v.Email}</td>
              <td>{v.CompanyProfile}</td>

              {role === "Admin" && (
                <td>
                  <button onClick={() => handleEdit(v)}>Edit</button>
                  <button
                    onClick={() => handleDelete(v.Id)}
                    style={{ marginLeft: 8 }}
                  >
                    Delete
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
