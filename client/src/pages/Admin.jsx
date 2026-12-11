import { useState, useEffect } from "react";

function Admin() {
  const [token, setToken] = useState(localStorage.getItem("adminToken") || "");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [messages, setMessages] = useState([]);
  const [projects, setProjects] = useState([]);
const [tab, setTab] = useState("messages");
const [newProject, setNewProject] = useState({ title: "", text: "", image: "", alt: "" });
const [notice, setNotice] = useState("");

  const logout = () => {
    localStorage.removeItem("adminToken");
    setToken("");
    setMessages([]);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Login failed");
        return;
      }
      localStorage.setItem("adminToken", data.token);
      setToken(data.token);
      setPassword("");
    } catch (err) {
      setError("Could not reach the server");
    }
  };

  useEffect(() => {
 
    if (!token) return;
    fetch("/api/messages", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (res.status === 401) {
          logout();
          return [];
        }
        return res.json();
      })
      .then((data) => setMessages(Array.isArray(data) ? data : []))
      .catch(() => setError("Could not load messages"));
  }, [token]);
     const authHeaders = {
  "Content-Type": "application/json",
  Authorization: `Bearer ${token}`,
};

const loadProjects = () => {
  fetch("/api/projects")
    .then((res) => res.json())
    .then((data) => setProjects(Array.isArray(data) ? data : []))
    .catch(() => setError("Could not load projects"));
};

useEffect(() => {
  if (token) loadProjects();
}, [token]);

const markRead = async (id) => {
  const res = await fetch(`/api/messages/${id}/read`, {
    method: "PATCH",
    headers: authHeaders,
  });
  if (res.ok) {
    setMessages(messages.map((m) => (m._id === id ? { ...m, read: true } : m)));
  }
};

const deleteMessage = async (id) => {
  if (!window.confirm("Delete this message?")) return;
  const res = await fetch(`/api/messages/${id}`, {
    method: "DELETE",
    headers: authHeaders,
  });
  if (res.ok) setMessages(messages.filter((m) => m._id !== id));
};

const deleteProject = async (id) => {
  if (!window.confirm("Delete this project?")) return;
  const res = await fetch(`/api/projects/${id}`, {
    method: "DELETE",
    headers: authHeaders,
  });
  if (res.ok) setProjects(projects.filter((p) => p._id !== id));
};

const addProject = async (e) => {
  e.preventDefault();
  setNotice("");
  const res = await fetch("/api/projects", {
    method: "POST",
    headers: authHeaders,
    body: JSON.stringify(newProject),
  });
  if (res.ok) {
    setNewProject({ title: "", text: "", image: "", alt: "" });
    setNotice("Project added.");
    loadProjects();
  } else {
    setNotice("Could not add the project.");
  }
};

  if (!token) {
    return (
      <section className="contact" style={{ minHeight: "100vh" }}>
        <div className="section-heading">
          <p className="section-subtitle">ADMIN</p>
          <h2>Studio Login</h2>
        </div>
        <div className="contact-container">
          <form className="contact-form" onSubmit={handleLogin}>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="contact-btn">
              Log In
            </button>
            {error && <p style={{ marginTop: "15px", color: "#a65d45" }}>{error}</p>}
          </form>
        </div>
      </section>
    );
  }

  return (
  <section className="contact" style={{ minHeight: "100vh" }}>
    <div className="section-heading">
      <p className="section-subtitle">ADMIN</p>
      <h2>Studio Dashboard</h2>
      <div style={{ display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap", marginTop: "10px" }}>
        <button
          className="contact-btn"
          style={{ width: "auto", padding: "10px 24px", opacity: tab === "messages" ? 1 : 0.6 }}
          onClick={() => setTab("messages")}
        >
          Messages ({messages.filter((m) => !m.read).length} new)
        </button>
        <button
          className="contact-btn"
          style={{ width: "auto", padding: "10px 24px", opacity: tab === "projects" ? 1 : 0.6 }}
          onClick={() => setTab("projects")}
        >
          Projects ({projects.length})
        </button>
        <button
          className="contact-btn"
          style={{ width: "auto", padding: "10px 24px", backgroundColor: "#2c2520" }}
          onClick={logout}
        >
          Log Out
        </button>
      </div>
    </div>

    <div className="contact-container">
      {tab === "messages" && (
        <>
          {messages.length === 0 && <p style={{ textAlign: "center" }}>No messages yet.</p>}
          {messages.map((m) => (
            <div
              className="contact-form"
              key={m._id}
              style={{ marginBottom: "20px", borderLeft: m.read ? "1px solid #e5ddd2" : "4px solid #b99a55" }}
            >
              <h3>
                {m.subject}{" "}
                {!m.read && <small style={{ color: "#a65d45" }}>• New</small>}
              </h3>
              <p><strong>{m.name}</strong> ({m.email})</p>
              <p style={{ margin: "12px 0" }}>{m.message}</p>
              <small>{new Date(m.createdAt).toLocaleString()}</small>
              <div style={{ marginTop: "14px", display: "flex", gap: "10px" }}>
                {!m.read && (
                  <button
                    className="contact-btn"
                    style={{ width: "auto", padding: "8px 18px" }}
                    onClick={() => markRead(m._id)}
                  >
                    Mark as read
                  </button>
                )}
                <button
                  className="contact-btn"
                  style={{ width: "auto", padding: "8px 18px", backgroundColor: "#a65d45" }}
                  onClick={() => deleteMessage(m._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </>
      )}

      {tab === "projects" && (
        <>
          <form className="contact-form" onSubmit={addProject} style={{ marginBottom: "30px" }}>
            <h3 style={{ marginBottom: "18px" }}>Add a Project</h3>
            <div className="form-group">
              <label htmlFor="ptitle">Title</label>
              <input
                id="ptitle"
                value={newProject.title}
                onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="ptext">Description</label>
              <textarea
                id="ptext"
                rows="3"
                value={newProject.text}
                onChange={(e) => setNewProject({ ...newProject, text: e.target.value })}
                required
              ></textarea>
            </div>
            <div className="form-group">
              <label htmlFor="pimage">Image path or link</label>
              <input
                id="pimage"
                placeholder="/imgs/livingroom2.jpg"
                value={newProject.image}
                onChange={(e) => setNewProject({ ...newProject, image: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="palt">Image description (optional)</label>
              <input
                id="palt"
                value={newProject.alt}
                onChange={(e) => setNewProject({ ...newProject, alt: e.target.value })}
              />
            </div>
            <button type="submit" className="contact-btn">Add Project</button>
            {notice && <p style={{ marginTop: "15px" }}>{notice}</p>}
          </form>

          {projects.map((p) => (
            <div
              className="contact-form"
              key={p._id}
              style={{ marginBottom: "20px", display: "flex", gap: "16px", alignItems: "center" }}
            >
              <img
                src={p.image}
                alt={p.alt}
                style={{ width: "90px", height: "70px", objectFit: "cover", borderRadius: "4px" }}
              />
              <div style={{ flex: 1 }}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
              <button
                className="contact-btn"
                style={{ width: "auto", padding: "8px 18px", backgroundColor: "#a65d45" }}
                onClick={() => deleteProject(p._id)}
              >
                Delete
              </button>
            </div>
          ))}
        </>
      )}
    </div>
  </section>
);
}

export default Admin;