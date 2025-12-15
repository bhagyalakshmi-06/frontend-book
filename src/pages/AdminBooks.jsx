import { Link } from "react-router-dom";

const AdminBooks = () => {
  // TEMP data (replace with API later)
  const books = [
    { id: 1, title: "Pride and Prejudice", author: "Jane Austen", available: true },
    { id: 2, title: "1984", author: "George Orwell", available: false },
    { id: 3, title: "The Great Gatsby", author: "F. Scott Fitzgerald", available: true },
  ];

  return (
    <div style={styles.container}>
      <h2>📚 Manage Books</h2>

      <Link to="/admin/add-book" style={styles.addBtn}>
        ➕ Add New Book
      </Link>

      <table style={styles.table}>
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {books.map((book) => (
            <tr key={book.id}>
              <td>{book.title}</td>
              <td>{book.author}</td>
              <td style={{ color: book.available ? "green" : "red" }}>
                {book.available ? "Available" : "Rented"}
              </td>
              <td>
                <button style={styles.editBtn}>Edit</button>
                <button style={styles.deleteBtn}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const styles = {
  container: {
    padding: "30px",
  },
  addBtn: {
    display: "inline-block",
    marginBottom: "15px",
    padding: "10px 15px",
    backgroundColor: "#2563eb",
    color: "#fff",
    textDecoration: "none",
    borderRadius: "5px",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  editBtn: {
    marginRight: "10px",
    padding: "5px 10px",
    backgroundColor: "orange",
    border: "none",
    cursor: "pointer",
  },
  deleteBtn: {
    padding: "5px 10px",
    backgroundColor: "red",
    color: "#fff",
    border: "none",
    cursor: "pointer",
  },
};

export default AdminBooks;
