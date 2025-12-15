import { useEffect, useState } from "react";

const Profile = () => {
  const [user, setUser] = useState({
    name: "Bhagyalakshmi K.R",
    email: "bhagya@gmail.com",
    place: "India",
    age: 21,
    education: "BCA",
    phone: "9876543210",
    booksRented: 2,
  });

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
          📚 Books Rented: <b>{user.booksRented}</b>
        </p>

        <button style={styles.button}>Edit Profile</button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginTop: "40px",
  },
  heading: {
    marginBottom: "20px",
  },
  card: {
    width: "350px",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0px 0px 10px rgba(0,0,0,0.1)",
  },
  rented: {
    marginTop: "10px",
    fontSize: "16px",
  },
  button: {
    marginTop: "15px",
    padding: "10px",
    width: "100%",
    border: "none",
    borderRadius: "5px",
    backgroundColor: "#4f46e5",
    color: "white",
    cursor: "pointer",
  },
};

export default Profile;
