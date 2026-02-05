import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import "./App.css";
import TaglineSection from "./TaglineSection";

const api = axios.create({
  baseURL: "http://localhost:8000",
});

function App() {
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState({
    id: "",
	username: "",
    eventname: "",
    eventlocation: "",
    eventtime: "",
    
  });
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState("");
  const [sortField, setSortField] = useState("id");
  const [sortDirection, setSortDirection] = useState("asc");

  // Auto-dismiss messages after 5 seconds
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        setMessage("");
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        setError("");
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  // Fetch all events
  const fetchEvents = async () => {
    setLoading(true);
    try {
      const res = await api.get("/events/");
      setEvents(res.data);
      setError("");
    } catch (err) {
      setError("Failed to fetch events");
    }
    setLoading(false);
  };

  useEffect(() => {
    // Inline initial fetch to avoid referencing external deps
    const run = async () => {
      setLoading(true);
      try {
        const res = await api.get("/events/");
        setEvents(res.data);
        setError("");
      } catch (err) {
        setError("Failed to fetch events");
      }
      setLoading(false);
    };
    run();
  }, []);

  // Handle sorting
  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  // Derived list with filter and sorting
  const filteredEvants = useMemo(() => {
    let filtered = events;
    
    // Apply filter
    const q = filter.trim().toLowerCase();
    if (q) {
      filtered = events.filter((p) =>
        String(p.id).includes(q) ||
        p.username?.toLowerCase().includes(q) ||
        p.eventname?.toLowerCase().includes(q)
      );
    }
    
    // Apply sorting
    return filtered.sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];
      
      // Handle numeric fields
      if (sortField === "id" || sortField === "eventname" || sortField === "eventlocation") {
        aVal = Number(aVal);
        bVal = Number(bVal);
      } else {
        // Handle string fields
        aVal = String(aVal).toLowerCase();
        bVal = String(bVal).toLowerCase();
      }
      
      if (aVal < bVal) return sortDirection === "asc" ? -1 : 1;
      if (aVal > bVal) return sortDirection === "asc" ? 1 : -1;
      return 0;
    });
  }, [events, filter, sortField, sortDirection]);

  // Handle form input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.username]: e.target.eventname });
  };

  // Reset form
  const resetForm = () => {
    setForm({ id: "", username: "", eventname: "", eventlocation: "", eventtime: "" });
    setEditId(null);
  };

  // Create or update event
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");
    try {
      if (editId) {
        await api.put(`/events/${editId}`, {
          ...form,
          id: Number(form.id),
          username: String(form.username),
          eventname: String(form.eventname),
		  eventlocation: String(form.eventlocation),
		  eventtime: String(form.eventtime),
		  
        });
        setMessage("event updated successfully");
      } else {
        await api.post("/events/", {
          ...form,
          id: Number(form.id),
          username: String(form.username),
          eventlocation: String(form.quantity),
		  eventname: String(form.eventname),
		  eventtime: String(form.eventtime),
        });
        setMessage("Event created successfully");
      }
      resetForm();
      fetchEvents();
    } catch (err) {
      setError(err.response?.data?.detail || "Operation failed");
    }
    setLoading(false);
  };

  // Edit events
  const handleEdit = (event) => {
    setForm({
      id: event.id,
      name: event.name,
      description: event.description,
      price: event.price,
      quantity: event.quantity,
    });
    setEditId(event.id);
    setMessage("");
    setError("");
  };

  // delete event
  const handleDelete = async (id) => {
    const ok = window.confirm("Delete this event?");
    if (!ok) return;
    setLoading(true);
    setMessage("");
    setError("");
    try {
      await api.delete(`/events/${id}`);
      setMessage("Events deleted successfully");
      fetchEvents();
    } catch (err) {
      setError("Delete failed");
    }
    setLoading(false);
  };

  const currency = (n) =>
    typeof n === "number" ? n.toFixed(2) : Number(n || 0).toFixed(2);

  return (
    <div className="app-bg">
      <header className="topbar">
        <div className="brand">
          <span className="brand-badge">📦</span>
          <h1>Scheduler</h1>
        </div>
        <div className="top-actions">
          <button className="btn btn-light" onClick={fetchEvents} disabled={loading}>
            Refresh
          </button>
        </div>
      </header>

      <div className="container">
        <div className="stats">
          <div className="chip">Total: {events.length}</div>
          <div className="search">
            <input
              type="text"
              placeholder="Search by id, username or eventname..."
              value={filter}
              onChange={(e) => setFilter(e.target.eventname)}
            />
          </div>
        </div>

        <div className="content-grid">
          <div className="card form-card">
            <h2>{editId ? "Edit Event" : "Add Event"}</h2>
            <form onSubmit={handleSubmit} className="product-form">
              <input
                type="number"
                name="id"
                placeholder="ID"
                value={form.id}
                onChange={handleChange}
                required
                disabled={!!editId}
              />
              <input
                type="text"
                name="username"
                placeholder="User Name"
                value={form.username}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="eventname"
                placeholder="Event Name"
                value={form.eventname}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="eventlocation"
                placeholder="Event Location"
                value={form.eventlocation}
                onChange={handleChange}
                required
                step="0.01"
              />
              <input
                type="text"
                name="eventtime"
                placeholder="Event Time"
                value={form.eventtime}
                onChange={handleChange}
                required
              />
              <div className="form-actions">
                <button className="btn" type="submit" disabled={loading}>
                  {editId ? "Update" : "Add"}
                </button>
                {editId && (
                  <button
                    className="btn btn-secondary"
                    type="button"
                    onClick={() => {
                      resetForm();
                      setMessage("");
                      setError("");
                    }}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
            {message && <div className="success-msg">{message}</div>}
            {error && <div className="error-msg">{error}</div>}
          </div>
          
          <TaglineSection />

          <div className="card list-card">
            <h2>Events</h2>
            {loading ? (
              <div className="loader">Loading...</div>
            ) : (
              <div className="scroll-x">
                <table className="product-table">
                  <thead>
                    <tr>
                      <th 
                        className={`sortable ${sortField === 'username' ? `sort-${sortDirection}` : ''}`}
                        onClick={() => handleSort('username')}
                      >
                        Username
                      </th>
                      <th 
                        className={`sortable ${sortField === 'eventname' ? `sort-${sortDirection}` : ''}`}
                        onClick={() => handleSort('eventname')}
                      >
                        Event Name
                      </th>
                      <th>Event Name</th>
                      <th 
                        className={`sortable ${sortField === 'eventlocation' ? `sort-${sortDirection}` : ''}`}
                        onClick={() => handleSort('eventlocation')}
                      >
                        Event Location
                      </th>
                      <th 
                        className={`sortable ${sortField === 'eventtime' ? `sort-${sortDirection}` : ''}`}
                        onClick={() => handleSort('eventtime')}
                      >
                        Event Time
                      </th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredEvents.map((p) => (
                      <tr key={p.id}>
                        <td>{p.id}</td>
                        <td className="name-cell">{p.username}</td>
                        <td className="desc-cell" title={p.eventname}>{p.eventname}</td>
                        <td className="price-cell">${currency(p.eventlocation)}</td>
                        <td>
                          <span className="qty-badge">{p.eventname}</span>
                        </td>
                        <td>
                          <div className="row-actions">
                            <button className="btn btn-edit" onClick={() => handleEdit(p)}>
                              Edit
                            </button>
                            <button className="btn btn-delete" onClick={() => handleDelete(p.id)}>
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {filteredevents.length === 0 && (
                      <tr>
                        <td colSpan={6} className="empty">
                          No events found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
