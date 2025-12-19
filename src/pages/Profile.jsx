import { useEffect, useState } from "react";
import api from "../api/api";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get("/users/profile", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });

        setUser(res.data.user);
      } catch (err) {
        console.log(err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) return <p>Loading profile...</p>;
  if (!user) return <p>No profile data</p>;

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>My Profile</h2>

      <div style={styles.card}>
        <p><b>Name:</b> {user.name}</p>
        <p><b>Email:</b> {user.email}</p>
        <p><b>Place:</b> {user.place}</p>
        <p><b>Age:</b> {user.age}</p>
        <p><b>Education:</b> {user.education}</p>
        <p><b>Phone:</b> {user.phone}</p>

        <hr />

        <p style={styles.rented}>
          📚 Books Rented: <b>{user.booksRented || 0}</b>
        </p>

        <button style={styles.button}>Edit Profile</button>
      </div>
    </div>
  );
};

export default Profile;
