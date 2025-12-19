import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

const AdminBooks = () => {
  const [books, setBooks] = useState([]);

  const fetchBooks = async () => {
    const res = await axios.get("http://localhost:5000/api/admin/books");
    setBooks(res.data);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const deleteBook = async (id) => {
    if (!window.confirm("Delete this book?")) return;

    await axios.delete(`http://localhost:5000/api/admin/books/${id}`);
    toast.success("Book deleted");
    fetchBooks();
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>📚 Manage Books</h2>

      <Link to="/admin/add-book">➕ Add Book</Link>

      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {books.map((b) => (
            <tr key={b._id}>
              <td>{b.title}</td>
              <td>{b.author}</td>
              <td>{b.available ? "Available" : "Rented"}</td>
              <td>
                <button onClick={() => deleteBook(b._id)}>🗑 Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminBooks;
