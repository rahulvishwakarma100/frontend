// Dashboard.js
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const API = "http://localhost:5000";

const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({});
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  // ✅ Fetch users
  const fetchUsers = () => {
    setLoading(true);
    fetch(`${API}/getAllUsers`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setUsers(data.users || []);
        else setUsers([]);
        setLoading(false);
      })
      .catch((err) => {
        console.error("❌ Error fetching users:", err);
        setUsers([]);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ✅ Delete user
  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    fetch(`${API}/api/delete-user/${id}`, { method: "DELETE" })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          alert("User deleted successfully!");
          fetchUsers();
        } else alert("Delete failed!");
      })
      .catch((err) => console.error("❌ Delete Error:", err));
  };

  // ✅ Edit
  const handleEditClick = (user) => {
    setEditingUser(user.id);
    setFormData({ ...user });
  };

  // ✅ Save edit
  const handleSave = (id) => {
    fetch(`${API}/register-step`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...formData }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          alert("User updated successfully!");
          setEditingUser(null);
          fetchUsers();
        } else alert("Update failed!");
      })
      .catch((err) => console.error("❌ Update Error:", err));
  };

  // ✅ Input change
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // ✅ Toggle chat/call
  const handlePermissionToggle = (id, field, value) => {
    fetch(`${API}/updatePermission`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, field, value }),
    })
      .then((res) => res.json())
      .then(() => fetchUsers())
      .catch((err) => console.error("❌ Permission Update Error:", err));
  };

  // ✅ Toggle status
  const toggleStatus = (id, currentStatus) => {
    const newStatus = currentStatus === "Active" ? "Inactive" : "Active";
    fetch(`${API}/register-step`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status: newStatus }),
    })
      .then((res) => res.json())
      .then(() => fetchUsers())
      .catch((err) => console.error("❌ Status Update Error:", err));
  };

  // ✅ Search filter
  const filteredUsers = users.filter(
    (u) =>
      (u.full_name || u.fullName || "")
        .toString()
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      String(u.id).includes(search)
  );

  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-warning"></div>
        <p className="mt-3 fw-semibold text-muted">Loading users...</p>
      </div>
    );
  }

  return (
    <div
      className="container-fluid py-4"
      style={{
        background: "linear-gradient(315deg, #f6d365, #fda085)",
        minHeight: "100vh",
      }}
    >
      <div className="container bg-white shadow-lg rounded-4 p-4">
        {/* Header */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mb-4">
          <h2 className="fw-bold text-warning mb-3 mb-md-0">
            <i className="bi bi-people-fill me-2"></i> User Dashboard
          </h2>
          <div
            className="input-group w-100 w-md-50 shadow-sm"
            style={{ maxWidth: 350 }}
          >
            <span className="input-group-text bg-warning text-white border-0">
              <i className="bi bi-search"></i>
            </span>
            <input
              type="text"
              className="form-control border-0"
              placeholder="Search by Name or ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Desktop Table */}
        <div className="d-none d-md-block table-responsive">
          {filteredUsers.length === 0 ? (
            <div className="alert alert-info text-center">No users found.</div>
          ) : (
            <table className="table align-middle table-hover text-center">
              <thead
                className="text-white"
                style={{
                  background:
                    "linear-gradient(90deg, rgb(210,150,50), rgb(212,108,70))",
                }}
              >
                <tr>
                  <th>ID</th>
                  <th>Profile</th>
                  <th>Full Name</th>
                  <th>Email</th>
                  <th>Mobile</th>
                  <th>State</th>
                  <th>City</th>
                  <th>Status</th>
                  <th>Chat</th>
                  <th>Call</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredUsers.map((u) => (
                  <tr key={u.id}>
                    <td>{u.id}</td>

                    <td>
                      {u.image ? (
                        <img
                          src={`${API}${u.image}`}
                          alt={u.full_name || u.fullName}
                          width="45"
                          height="45"
                          className="rounded-circle border border-warning"
                          style={{ objectFit: "cover" }}
                        />
                      ) : (
                        <i className="bi bi-person-circle fs-4 text-secondary"></i>
                      )}
                    </td>

                    {editingUser === u.id ? (
                      <>
                        {["full_name", "email", "mobile", "user_state", "city"].map(
                          (field) => (
                            <td key={field}>
                              <input
                                name={field}
                                value={formData[field] || ""}
                                onChange={handleChange}
                                className="form-control form-control-sm"
                              />
                            </td>
                          )
                        )}
                      </>
                    ) : (
                      <>
                        <td>{u.full_name || u.fullName}</td>
                        <td>{u.email}</td>
                        <td>{u.mobile}</td>
                        <td>{u.user_state}</td>
                        <td>{u.city}</td>
                      </>
                    )}

                    <td>
                      <button
                        className={`btn btn-sm px-3 ${
                          u.status === "Active" ? "btn-success" : "btn-secondary"
                        }`}
                        onClick={() => toggleStatus(u.id, u.status)}
                      >
                        {u.status}
                      </button>
                    </td>

                    <td>
                      <i
                        className={`bi ${
                          u.canChat
                            ? "bi-check-circle-fill text-success"
                            : "bi-x-circle-fill text-danger"
                        }`}
                        onClick={() =>
                          handlePermissionToggle(u.id, "can_chat", !u.canChat)
                        }
                        style={{ cursor: "pointer", fontSize: "18px" }}
                        title={u.canChat ? "Can Chat" : "Chat disabled"}
                      ></i>
                    </td>

                    <td>
                      <i
                        className={`bi ${
                          u.canCall
                            ? "bi-check-circle-fill text-success"
                            : "bi-x-circle-fill text-danger"
                        }`}
                        onClick={() =>
                          handlePermissionToggle(u.id, "can_call", !u.canCall)
                        }
                        style={{ cursor: "pointer", fontSize: "18px" }}
                        title={u.canCall ? "Can Call" : "Call disabled"}
                      ></i>
                    </td>

                    <td className="d-flex flex-wrap justify-content-center gap-2">
                      {editingUser === u.id ? (
                        <>
                          <button
                            className="btn btn-success btn-sm"
                            onClick={() => handleSave(u.id)}
                          >
                            <i className="bi bi-check-circle me-1"></i>Save
                          </button>
                          <button
                            className="btn btn-secondary btn-sm"
                            onClick={() => setEditingUser(null)}
                          >
                            <i className="bi bi-x-circle me-1"></i>Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          {/* VIEW: navigate to /moredetail/:id passing state */}
                          <button
                            className="btn btn-warning btn-sm text-white"
                            onClick={() => navigate(`/userview/${u.id}`, { state: u })}
                            title="View"
                          >
                            <i className="bi bi-eye-fill"></i>
                          </button>

                          {/* EDIT */}
                          <button
                            className="btn btn-primary btn-sm"
                            onClick={() => handleEditClick(u)}
                            title="Edit"
                          >
                            <i className="bi bi-pencil-square"></i>
                          </button>

                          {/* DELETE */}
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => handleDelete(u.id)}
                            title="Delete"
                          >
                            <i className="bi bi-trash3"></i>
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Mobile Card View */}
        <div className="d-md-none">
          {filteredUsers.length === 0 ? (
            <div className="alert alert-info text-center">No users found.</div>
          ) : (
            filteredUsers.map((u) => (
              <div
                key={u.id}
                className="card shadow-sm mb-3 border-0"
                style={{ borderRadius: "12px" }}
              >
                <div className="card-body">
                  <div className="d-flex align-items-center mb-2">
                    {u.image ? (
                      <img
                        src={`${API}${u.image}`}
                        alt={u.full_name || u.fullName}
                        className="rounded-circle border border-warning me-2"
                        width="55"
                        height="55"
                      />
                    ) : (
                      <i className="bi bi-person-circle fs-1 me-2 text-secondary"></i>
                    )}
                    <div className="flex-grow-1">
                      <h6 className="fw-bold mb-0 text-warning">
                        {u.full_name || u.fullName}
                      </h6>
                      <small>ID: {u.id}</small>
                    </div>

                    <div className="d-flex flex-column align-items-end gap-1">
                      <span
                        className={`badge ${
                          u.status === "Active" ? "bg-success" : "bg-secondary"
                        }`}
                        style={{ fontSize: "12px" }}
                        onClick={() => toggleStatus(u.id, u.status)}
                      >
                        {u.status}
                      </span>

                      <div className="d-flex gap-1">
                        <i
                          className={`bi ${
                            u.canChat ? "bi-chat-dots-fill text-success" : "bi-chat-dots text-danger"
                          } fs-5`}
                          onClick={() =>
                            handlePermissionToggle(u.id, "can_chat", !u.canChat)
                          }
                          style={{ cursor: "pointer" }}
                        ></i>
                        <i
                          className={`bi ${
                            u.canCall ? "bi-telephone-fill text-success" : "bi-telephone-x text-danger"
                          } fs-5`}
                          onClick={() =>
                            handlePermissionToggle(u.id, "can_call", !u.canCall)
                          }
                          style={{ cursor: "pointer" }}
                        ></i>
                      </div>
                    </div>
                  </div>

                  <p className="mb-1"><i className="bi bi-envelope"></i> {u.email}</p>
                  <p className="mb-1"><i className="bi bi-phone"></i> {u.mobile}</p>
                  <p className="mb-2"><i className="bi bi-geo-alt"></i> {u.city}, {u.user_state}</p>

                  <div className="d-flex justify-content-between mt-2">
                    <div className="d-flex gap-2">
                      <button
                        className="btn btn-warning btn-sm text-white"
                        onClick={() => navigate(`/moredetail/${u.id}`, { state: u })}
                      >
                        View
                      </button>
                      <button
                        className="btn btn-primary btn-sm"
                        onClick={() => handleEditClick(u)}
                      >
                        Edit
                      </button>
                    </div>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(u.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
