import { useEffect, useState } from "react";
import api from "../api/api";
import { toast } from "react-toastify";

const Profile = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    education: "",
    age: "",
    password: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [avatar, setAvatar] = useState(""); 
  const [editMode, setEditMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false); // 🔹 Dark mode toggle

  // Fetch profile
  const fetchProfile = async () => {
    try {
      const res = await api.get("/users/profile");
      const user = res.data.user;
      setForm({
        ...form,
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        address: user.address || "",
        education: user.education || "",
        age: user.age || "",
      });
      setAvatar(user.avatar || "");
    } catch (err) {
      toast.error("Failed to load profile");
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSave = async (e) => {
    e.preventDefault();
    if (form.newPassword && form.newPassword !== form.confirmPassword) {
      return toast.error("New password and confirm password do not match");
    }

    try {
      setLoading(true);
      await api.put("/users/profile", {
        ...form,
        avatar,
      });
      toast.success("Profile updated!");
      setEditMode(false);
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  const completion = Math.min(
    100,
    Object.values(form).filter((v) => v).length * 12
  );

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "40px auto",
        padding: "30px",
        borderRadius: "16px",
        background: darkMode ? "#1e293b" : "#f3f4f6",
        color: darkMode ? "#f3f4f6" : "#1e293b",
        boxShadow: "0 12px 30px rgba(0,0,0,0.2)",
        fontFamily: "Poppins, sans-serif",
        transition: "all 0.3s ease",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2>My Profile</h2>
        <button
          onClick={() => setDarkMode(!darkMode)}
          style={{
            padding: "6px 12px",
            borderRadius: "6px",
            border: "none",
            cursor: "pointer",
            background: darkMode ? "#f3f4f6" : "#1e293b",
            color: darkMode ? "#1e293b" : "#f3f4f6",
            fontWeight: "600",
            transition: "all 0.3s ease",
          }}
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

      {/* Avatar */}
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <img
          src={avatar || "https://i.pravatar.cc/150"}
          alt="avatar"
          style={{
            width: "120px",
            height: "120px",
            borderRadius: "50%",
            objectFit: "cover",
            marginBottom: "10px",
          }}
        />
        {editMode && (
          <input
            type="text"
            placeholder="Avatar URL"
            value={avatar}
            onChange={(e) => setAvatar(e.target.value)}
            style={inputStyle(editMode, darkMode)}
          />
        )}
      </div>

      {/* Progress Bar */}
      <div style={{ background: darkMode ? "#334155" : "#ddd", height: "10px", borderRadius: "10px", marginBottom: "20px" }}>
        <div
          style={{
            width: `${completion}%`,
            height: "100%",
            background: "#16a34a",
            borderRadius: "10px",
            transition: "width 0.5s ease",
          }}
        />
      </div>

      <form onSubmit={handleSave} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <input name="name" value={form.name} onChange={handleChange} placeholder="Name" disabled={!editMode} style={inputStyle(editMode, darkMode)} />
        <input name="email" value={form.email} onChange={handleChange} placeholder="Email" disabled={!editMode} style={inputStyle(editMode, darkMode)} />
        <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" disabled={!editMode} style={inputStyle(editMode, darkMode)} />
        <input name="address" value={form.address} onChange={handleChange} placeholder="Address" disabled={!editMode} style={inputStyle(editMode, darkMode)} />
        <input name="education" value={form.education} onChange={handleChange} placeholder="Education" disabled={!editMode} style={inputStyle(editMode, darkMode)} />
        <input name="age" value={form.age} onChange={handleChange} placeholder="Age" disabled={!editMode} style={inputStyle(editMode, darkMode)} />

        {editMode && <>
          <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Current Password" style={inputStyle(editMode, darkMode)} />
          <input name="newPassword" type="password" value={form.newPassword} onChange={handleChange} placeholder="New Password" style={inputStyle(editMode, darkMode)} />
          <input name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} placeholder="Confirm New Password" style={inputStyle(editMode, darkMode)} />
        </>}

        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "10px" }}>
          <button type="button" onClick={() => setEditMode(!editMode)} style={btnStyle(editMode ? "#f87171" : "#2563eb")}>
            {editMode ? "Cancel" : "Edit Profile"}
          </button>

          {editMode && (
            <button type="submit" disabled={loading} style={{ ...btnStyle("#16a34a"), transform: loading ? "scale(0.95)" : "scale(1)", transition: "transform 0.2s ease" }}>
              {loading ? "Saving..." : "Save"}
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

const inputStyle = (editMode, darkMode) => ({
  padding: "10px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  background: editMode ? (darkMode ? "#334155" : "#fff") : darkMode ? "#1e293b" : "#f3f4f6",
  color: darkMode ? "#f3f4f6" : "#1e293b",
  cursor: editMode ? "text" : "default",
});

const btnStyle = (bg) => ({
  padding: "10px 18px",
  border: "none",
  borderRadius: "8px",
  backgroundColor: bg,
  color: "#fff",
  cursor: "pointer",
  fontWeight: "600",
});

export default Profile;
