import "./SocAlerts.css";
import { useState, useEffect } from "react";

export default function SocAlerts() {
  const [alerts, setAlerts] = useState([]);
  const [message, setMessage] = useState("Loading...");
  const [sprays, setSprays] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5001/api/alerts", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Could not load alerts.");
        return res.json();
      })
      .then((data) => {
        setAlerts(data);
        setMessage(data.length ? "" : "No alerts.");
      })
      .catch((error) => setMessage(error.message));
  }, []);

  useEffect(() => {
    fetch("http://localhost:5001/api/alerts/spraying", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    })
      .then((res) => (res.ok ? res.json() : []))
      .then(setSprays)
      .catch((error) => console.error(error));
  }, []);

  async function changeStatus(id, status) {
    try {
      const res = await fetch(`http://localhost:5001/api/alerts/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error("Could not update status.");

      setAlerts((list) => list.map((a) => (a.id === id ? { ...a, status } : a)));
      setMessage("");
    } catch (error) {
      setMessage(error.message);
    }
  }

  const openCount = alerts.filter((a) => a.status !== "Closed").length;const countByStatus = (status) => alerts.filter((a) => a.status === status).length;
  const time = (value) => new Date(value).toLocaleString();

  return (
    <div>
      <div className="page-heading">
        <h2>SOC Alerts</h2>
        <p>Suspicious login activity</p>
      </div>

    <div className="soc-summary">
    <div className="panel">Open<strong>{countByStatus("Open")}</strong></div>
    <div className="panel">Investigating<strong>{countByStatus("Investigating")}</strong></div>
    <div className="panel">Closed<strong>{countByStatus("Closed")}</strong></div>
    <div className="panel">Password spraying<strong>{sprays.length}</strong></div>
    </div>

      <div className="panel">
        <h3>Success after failed logins</h3>
        <p>{message}</p>
        <div className="report-table-wrap">
          <table className="report-table">
            <thead>
              <tr><th>Severity</th><th>Account</th><th>IP address</th><th>Failed</th><th>Time</th><th>Status</th></tr>
            </thead>
            <tbody>
              {alerts.map((a) => (
                <tr key={a.id}>
                  <td><span className="soc-high">High</span></td>
                  <td>{a.email}</td>
                  <td>{a.ip_address}</td>
                  <td>{a.failed_count}</td>
                  <td>{time(a.created_at)}</td>
                  <td>
                    <select value={a.status} onChange={(e) => changeStatus(a.id, e.target.value)}>
                      <option>Open</option>
                      <option>Investigating</option>
                      <option>Closed</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="panel">
        <h3>Password spraying</h3>
        {sprays.length === 0 && <p>No spraying detected.</p>}
        <div className="report-table-wrap">
          <table className="report-table">
            <thead>
              <tr><th>Severity</th><th>IP address</th><th>Accounts</th><th>Last seen</th></tr>
            </thead>
            <tbody>
              {sprays.map((s) => (
                <tr key={s.ip_address + s.last_seen}>
                  <td><span className="soc-high">High</span></td>
                  <td>{s.ip_address}</td>
                  <td>{s.account_count}</td>
                  <td>{time(s.last_seen)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}