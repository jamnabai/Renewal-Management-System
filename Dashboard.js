import { useEffect, useState } from "react";
import api from "../services/api";

export default function Dashboard() {
  const [services, setServices] = useState([]);
  const [licenses, setLicenses] = useState([]);
  const [counts, setCounts] = useState({
    vendors: 0,
    services: 0,
    licenses: 0
  });

  const loadDashboard = async () => {
    try {
      const [v, s, l] = await Promise.all([
        api.get("/vendors"),
        api.get("/services"),
        api.get("/licenses")
      ]);

      setCounts({
        vendors: v.data.length,
        services: s.data.length,
        licenses: l.data.length
      });

      setServices(s.data);
      setLicenses(l.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  // Helper: days difference
  const daysLeft = date => {
    const today = new Date();
    const d = new Date(date);
    return Math.ceil((d - today) / (1000 * 60 * 60 * 24));
  };

  const upcomingServices = services.filter(
    s => daysLeft(s.RenewalDate) <= 30 && daysLeft(s.RenewalDate) >= 0
  );

  const upcomingLicenses = licenses.filter(
    l => daysLeft(l.ExpiryDate) <= 30 && daysLeft(l.ExpiryDate) >= 0
  );

  return (
    <div style={{ padding: 20 }}>
      <h2>Dashboard</h2>

      {/* COUNTS */}
      <div style={{ display: "flex", gap: 20, marginBottom: 30 }}>
        <div style={cardStyle}>Vendors<br /><b>{counts.vendors}</b></div>
        <div style={cardStyle}>Services<br /><b>{counts.services}</b></div>
        <div style={cardStyle}>Licenses<br /><b>{counts.licenses}</b></div>
      </div>

      {/* UPCOMING RENEWALS */}
      <h3>Upcoming Service Renewals (Next 30 Days)</h3>
      {upcomingServices.length === 0 ? (
        <p>No upcoming renewals</p>
      ) : (
        <table border="1" cellPadding="8">
          <thead>
            <tr>
              <th>Vendor</th>
              <th>Service</th>
              <th>Renewal Date</th>
              <th>Days Left</th>
            </tr>
          </thead>
          <tbody>
            {upcomingServices.map(s => (
              <tr key={s.Id}>
                <td>{s.CompanyName}</td>
                <td>{s.ServiceName}</td>
                <td>{s.RenewalDate.split("T")[0]}</td>
                <td>{daysLeft(s.RenewalDate)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <br />

      {/* LICENSE EXPIRY */}
      <h3>Upcoming License Expiry (Next 30 Days)</h3>
      {upcomingLicenses.length === 0 ? (
        <p>No upcoming license expiry</p>
      ) : (
        <table border="1" cellPadding="8">
          <thead>
            <tr>
              <th>Vendor</th>
              <th>Product</th>
              <th>Expiry Date</th>
              <th>Days Left</th>
            </tr>
          </thead>
          <tbody>
            {upcomingLicenses.map(l => (
              <tr key={l.Id}>
                <td>{l.CompanyName}</td>
                <td>{l.ProductName}</td>
                <td>{l.ExpiryDate.split("T")[0]}</td>
                <td>{daysLeft(l.ExpiryDate)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

const cardStyle = {
  border: "1px solid #ccc",
  padding: 20,
  width: 150,
  textAlign: "center",
  fontSize: 16
};
