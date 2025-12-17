import { useEffect, useState } from "react";
import api from "../services/api";

export default function Licenses() {
  const [licenses, setLicenses] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    VendorId: "",
    ProductName: "",
    LicenseKey: "",
    LicenseType: "",
    ExpiryDate: "",
    UserCount: "",
    Remarks: ""
  });

  const role = localStorage.getItem("role");

  const loadData = async () => {
    try {
      const l = await api.get("/licenses");
      const v = await api.get("/vendors");
      setLicenses(l.data);
      setVendors(v.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load license data");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setEditId(null);
    setForm({
      VendorId: "",
      ProductName: "",
      LicenseKey: "",
      LicenseType: "",
      ExpiryDate: "",
      UserCount: "",
      Remarks: ""
    });
  };

  const handleSubmit = async e => {
    e.preventDefault();

    if (!form.VendorId || !form.ProductName || !form.ExpiryDate) {
      alert("Vendor, Product Name and Expiry Date are required");
      return;
    }

    try {
      if (editId) {
        await api.put(`/licenses/${editId}`, form);
        alert("License updated");
      } else {
        await api.post("/licenses", form);
        alert("License added");
      }
      resetForm();
      loadData();
    } catch {
      alert("Error saving license");
    }
  };

  const handleEdit = l => {
    setEditId(l.Id);
    setForm({
      VendorId: l.VendorId,
      ProductName: l.ProductName,
      LicenseKey: l.LicenseKey === "********" ? "" : l.LicenseKey,
      LicenseType: l.LicenseType || "",
      ExpiryDate: l.ExpiryDate.split("T")[0],
      UserCount: l.UserCount || "",
      Remarks: l.Remarks || ""
    });
  };

  const handleDelete = async id => {
    if (!window.confirm("Delete this license?")) return;
    try {
      await api.delete(`/licenses/${id}`);
      loadData();
    } catch {
      alert("Error deleting license");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Licenses</h2>

      {/* ADD / EDIT FORM */}
      {role === "Admin" && (
        <form onSubmit={handleSubmit} style={{ marginBottom: 30 }}>
          <h3>{editId ? "Edit License" : "Add License"}</h3>

          <select name="VendorId" value={form.VendorId} onChange={handleChange}>
            <option value="">-- Select Vendor --</option>
            {vendors.map(v => (
              <option key={v.Id} value={v.Id}>
                {v.CompanyName}
              </option>
            ))}
          </select>
          <br /><br />

          <input
            name="ProductName"
            placeholder="Product Name"
            value={form.ProductName}
            onChange={handleChange}
          /><br /><br />

          <input
            name="LicenseKey"
            placeholder="License Key"
            value={form.LicenseKey}
            onChange={handleChange}
          /><br /><br />

          <input
            name="LicenseType"
            placeholder="License Type (Annual / Perpetual)"
            value={form.LicenseType}
            onChange={handleChange}
          /><br /><br />

          <label>Expiry Date:</label><br />
          <input
            type="date"
            name="ExpiryDate"
            value={form.ExpiryDate}
            onChange={handleChange}
          /><br /><br />

          <input
            name="UserCount"
            type="number"
            placeholder="User / Device Count"
            value={form.UserCount}
            onChange={handleChange}
          /><br /><br />

          <textarea
            name="Remarks"
            placeholder="Remarks"
            value={form.Remarks}
            onChange={handleChange}
          /><br /><br />

          <button type="submit">
            {editId ? "Update License" : "Add License"}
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
      )}

      <hr />

      {/* LICENSE LIST */}
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Vendor</th>
            <th>Product</th>
            <th>License Key</th>
            <th>Expiry Date</th>
            <th>Users</th>
            {role === "Admin" && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {licenses.map(l => (
            <tr key={l.Id}>
              <td>{l.CompanyName}</td>
              <td>{l.ProductName}</td>
              <td>{l.LicenseKey}</td>
              <td>{l.ExpiryDate.split("T")[0]}</td>
              <td>{l.UserCount}</td>

              {role === "Admin" && (
                <td>
                  <button onClick={() => handleEdit(l)}>Edit</button>
                  <button
                    onClick={() => handleDelete(l.Id)}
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
