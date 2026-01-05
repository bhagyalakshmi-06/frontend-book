import { useEffect, useState } from "react";
import Modal from "react-modal";
import api from "../api/api";
import { toast } from "react-toastify";

Modal.setAppElement("#root");

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);
  const [roleUpdating, setRoleUpdating] = useState(false);
  const [rentals, setRentals] = useState([]);
  const [likes, setLikes] = useState([]);
  const [loadingDetails, setLoadingDetails] = useState(false);

  // 🔹 Fetch users
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await api.get("/admin/users");
        setUsers(res.data);
      } catch (err) {
        toast.error("Failed to load users");
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const openModal = async (user) => {
    setSelectedUser(user);
    setLoadingDetails(true);
    try {
      const [rentalsRes, likesRes] = await Promise.all([
        api.get(`/admin/users/${user._id}/rentals`),
        api.get(`/admin/users/${user._id}/likes`),
      ]);
      setRentals(rentalsRes.data);
      setLikes(likesRes.data);
    } catch (err) {
      toast.error("Failed to load user details");
    } finally {
      setLoadingDetails(false);
    }
  };

  const closeModal = () => {
    setSelectedUser(null);
    setRentals([]);
    setLikes([]);
  };

  // 🔁 Toggle role
  const toggleRole = async () => {
    if (!selectedUser) return;
    try {
      setRoleUpdating(true);
      const res = await api.put(`/admin/users/${selectedUser._id}/role`);
      setUsers((prev) =>
        prev.map((u) => (u._id === selectedUser._id ? res.data : u))
      );
      setSelectedUser(res.data);
      toast.success("Role updated");
    } catch (err) {
      toast.error("Failed to update role");
    } finally {
      setRoleUpdating(false);
    }
  };

  // ❌ Delete user
  const handleDeleteUser = async (userId) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      await api.delete(`/admin/users/${userId}`);
      toast.success("User deleted successfully");
      setUsers(users.filter((u) => u._id !== userId));
      closeModal();
    } catch (err) {
      toast.error("Failed to delete user");
    }
  };

  if (loading) return <p style={{ padding: "30px" }}>Loading users…</p>;

  return (
    <div style={styles.page}>
      <h2 style={styles.heading}>👥 Manage Users</h2>
      <p style={styles.subheading}>View and manage registered users</p>

      <div style={styles.grid}>
        {users.map((user) => (
          <div
            key={user._id}
            style={styles.card}
            onClick={() => openModal(user)}
          >
            <div style={styles.avatar}>
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div style={styles.info}>
              <h3 style={styles.name}>{user.name}</h3>
              <p style={styles.email}>{user.email}</p>
              <span
                style={{
                  ...styles.role,
                  background: user.role === "admin" ? "#fee2e2" : "#e0f2fe",
                  color: user.role === "admin" ? "#b91c1c" : "#0369a1",
                }}
              >
                {user.role.toUpperCase()}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* ================= MODAL ================= */}
      <Modal
        isOpen={!!selectedUser}
        onRequestClose={closeModal}
        style={modalStyles}
      >
        {selectedUser && (
          <div style={modalUI.container}>
            {/* Header */}
            <div style={modalUI.header}>
              <div style={modalUI.avatar}>
                {selectedUser.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <h2 style={modalUI.name}>{selectedUser.name}</h2>
                <p style={modalUI.email}>{selectedUser.email}</p>
              </div>
            </div>

            {/* Details */}
            <div style={modalUI.details}>
              <Detail label="Phone" value={selectedUser.phone} />
              <Detail label="Address" value={selectedUser.address} />
              <Detail label="Education" value={selectedUser.education} />
              <Detail label="Age" value={selectedUser.age} />
            </div>

            {/* Role */}
            <div style={{ marginBottom: "20px" }}>
              <span
                style={{
                  ...modalUI.roleBadge,
                  background:
                    selectedUser.role === "admin" ? "#fee2e2" : "#e0f2fe",
                  color:
                    selectedUser.role === "admin" ? "#b91c1c" : "#0369a1",
                }}
              >
                {selectedUser.role.toUpperCase()}
              </span>
            </div>

            {/* Rentals & Likes */}
            <div style={{ marginBottom: "20px" }}>
              <h4>📚 Rentals</h4>
              {loadingDetails ? (
                <p>Loading…</p>
              ) : rentals.length === 0 ? (
                <p>No rentals</p>
              ) : (
                <ul>
                  {rentals.map((r) => (
                    <li key={r._id}>
                      {r.book.title} – {r.status.toUpperCase()}
                    </li>
                  ))}
                </ul>
              )}
              <h4>❤️ Liked Books</h4>
              {loadingDetails ? (
                <p>Loading…</p>
              ) : likes.length === 0 ? (
                <p>No liked books</p>
              ) : (
                <ul>
                  {likes.map((b) => (
                    <li key={b._id}>{b.title}</li>
                  ))}
                </ul>
              )}
            </div>

            {/* Actions */}
            <div style={modalUI.actions}>
              <button
                onClick={toggleRole}
                disabled={roleUpdating}
                style={modalUI.primaryBtn}
              >
                {roleUpdating ? "Updating..." : "Toggle Role"}
              </button>

              <button
                onClick={() => handleDeleteUser(selectedUser._id)}
                style={{ ...modalUI.closeBtn, background: "#ef4444" }}
              >
                Delete User
              </button>

              <button onClick={closeModal} style={modalUI.closeBtn}>
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

/* ================= HELPER ================= */
const Detail = ({ label, value }) => (
  <div>
    <p style={{ fontSize: "11px", color: "#64748b" }}>{label}</p>
    <p style={{ fontSize: "14px", fontWeight: "600" }}>{value || "-"}</p>
  </div>
);

/* ================= STYLES ================= */
const styles = {
  page: { padding: "30px", minHeight: "100vh", background: "linear-gradient(180deg, #f8fafc 0%, #eef2ff 100%)", fontFamily: "'Inter', sans-serif" },
  heading: { fontSize: "28px", fontWeight: "700", marginBottom: "6px" },
  subheading: { fontSize: "14px", color: "#64748b", marginBottom: "30px" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "24px" },
  card: { background: "#fff", borderRadius: "18px", padding: "18px", display: "flex", gap: "16px", alignItems: "center", cursor: "pointer", boxShadow: "0 12px 30px rgba(0,0,0,0.08)", transition: "transform 0.2s ease" },
  avatar: { width: "48px", height: "48px", borderRadius: "50%", background: "linear-gradient(135deg, #6366f1, #a78bfa)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "18px" },
  info: { flex: 1 },
  name: { fontSize: "16px", fontWeight: "600" },
  email: { fontSize: "13px", color: "#475569", marginBottom: "8px" },
  role: { fontSize: "11px", padding: "4px 10px", borderRadius: "999px", fontWeight: "700" },
};

/* ================= MODAL STYLES ================= */
const modalStyles = {
  overlay: { backgroundColor: "rgba(0,0,0,0.65)", backdropFilter: "blur(6px)", zIndex: 2000 },
  content: { top: "50%", left: "50%", transform: "translate(-50%, -50%)", borderRadius: "22px", padding: "28px", maxWidth: "520px", width: "92%", border: "none", background: "linear-gradient(180deg, rgba(255,255,255,0.96), rgba(245,247,255,0.96))", boxShadow: "0 30px 80px rgba(0,0,0,0.35)" },
};

const modalUI = {
  container: { fontFamily: "'Inter', sans-serif" },
  header: { display: "flex", alignItems: "center", gap: "16px", marginBottom: "20px" },
  avatar: { width: "64px", height: "64px", borderRadius: "50%", background: "linear-gradient(135deg, #6366f1, #a78bfa)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "28px", fontWeight: "700" },
  name: { fontSize: "22px", fontWeight: "700" },
  email: { fontSize: "14px", color: "#64748b" },
  details: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "18px" },
  roleBadge: { padding: "6px 14px", borderRadius: "999px", fontSize: "12px", fontWeight: "700" },
  actions: { display: "flex", justifyContent: "flex-end", gap: "12px" },
  primaryBtn: { padding: "10px 18px", borderRadius: "10px", border: "none", background: "linear-gradient(135deg, #22c55e, #16a34a)", color: "#fff", fontWeight: "600", cursor: "pointer" },
  closeBtn: { padding: "10px 18px", borderRadius: "10px", border: "none", background: "#ef4444", color: "#fff", fontWeight: "600", cursor: "pointer" },
};

export default AdminUsers;
