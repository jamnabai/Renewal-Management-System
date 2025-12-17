import { useEffect, useState } from "react";
import api from "../services/api";

export default function Services() {
  const [services, setServices] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    VendorId: "",
    ServiceName: "",
    StartDate: "",
    RenewalDate: "",
    Amount: "",
    ReminderEnabled: true,
    Remarks: ""
  });

  const role = localStorage.getItem("role");

  const loadData = async () => {
    const s = await api.get("/services");
    const v = await api.get("/vendors");
    setServices(s.data);
    setVendors(v.data);
     
  };

  useEffect(() => {
    loadData();
  }, []);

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
      VendorId: "",
      ServiceName: "",
      StartDate: "",
      RenewalDate: "",
      Amount: "",
      ReminderEnabled: true,
      Remarks: ""
    });
  };

  const handleSubmit = async e => {
    e.preventDefault();

    if (!form.VendorId || !form.ServiceName || !form.RenewalDate) {
      alert("Vendor, Service Name and Renewal Date are required");
      return;
    }

    try {
      if (editId) {
        await api.put(`/services/${editId}`, form);
        alert("Service updated");
      } else {
        await api.post("/services", form);
        alert("Service added");
      }
      resetForm();
      loadData();
    } catch {
      alert("Error saving service");
    }
  };

  const handleEdit = s => {
    setEditId(s.Id);
    setForm({
      VendorId: s.VendorId,
      ServiceName: s.ServiceName,
      StartDate: s.StartDate ? s.StartDate.split("T")[0] : "",
      RenewalDate: s.RenewalDate.split("T")[0],
      Amount: s.Amount || "",
      ReminderEnabled: s.ReminderEnabled,
      Remarks: s.Remarks || ""
    });
  };

  const handleDelete = async id => {
    if (!window.confirm("Delete this service?")) return;
    try {
      await api.delete(`/services/${id}`);
      loadData();
    } catch {
      alert("Error deleting service");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Services / Renewals</h2>

      {/* ADD / EDIT FORM */}
      {role === "Admin" && (
        <form onSubmit={handleSubmit} style={{ marginBottom: 30 }}>
          <h3>{editId ? "Edit Service" : "Add Service"}</h3>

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
            name="ServiceName"
            placeholder="Service Name"
            value={form.ServiceName}
            onChange={handleChange}
          /><br /><br />

          <label>Start Date:</label><br />
          <input
            type="date"
            name="StartDate"
            value={form.StartDate}
            onChange={handleChange}
          /><br /><br />

          <label>Renewal Date:</label><br />
          <input
            type="date"
            name="RenewalDate"
            value={form.RenewalDate}
            onChange={handleChange}
          /><br /><br />

          <input
            name="Amount"
            type="number"
            placeholder="Amount"
            value={form.Amount}
            onChange={handleChange}
          /><br /><br />

          <label>
            <input
              type="checkbox"
              name="ReminderEnabled"
              checked={form.ReminderEnabled}
              onChange={handleChange}
            />
            Enable Reminder
          </label>
          <br /><br />

          <textarea
            name="Remarks"
            placeholder="Remarks"
            value={form.Remarks}
            onChange={handleChange}
          /><br /><br />

          <button type="submit">
            {editId ? "Update Service" : "Add Service"}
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

      {/* SERVICE LIST */}
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Vendor</th>
            <th>Service</th>
            <th>Renewal Date</th>
            <th>Amount</th>
            <th>Reminder</th>
            {role === "Admin" && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {services.map(s => (
            <tr key={s.Id}>
              <td>{s.CompanyName}{!s.VendorActive && " (Inactive)"}</td>
              <td>{s.ServiceName}</td>
              <td>{s.RenewalDate.split("T")[0]}</td>
              <td>{s.Amount}</td>
              <td>{s.ReminderEnabled ? "Yes" : "No"}</td>

              {role === "Admin" && (
                <td>
                  <button onClick={() => handleEdit(s)}>Edit</button>
                  <button
                    onClick={() => handleDelete(s.Id)}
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
