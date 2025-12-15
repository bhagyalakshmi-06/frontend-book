import { useEffect, useState } from "react";
import api from "../api/api";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    api.get("/admin/users")
      .then(res => setUsers(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>All Users</h2>

      {users.map(user => (
        <div key={user._id} style={styles.card}>
          <p>{user.name} - {user.email}</p>
        </div>
      ))}
    </div>
  );
};

const styles = {
  card: {
    border: "1px solid #ccc",
    padding: "10px",
    marginBottom: "10px"
  }
};

export default AdminUsers;
