import { useState } from "react";
import api from "../services/api";

function ServerForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const save = async (e) => {
    e.preventDefault();
    try {
      await api.post("/tasks", {
        title,
        description
      });
      window.location.reload();
    } catch (error) {
      console.error("Gagal menambahkan data:", error);
    }
  };

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-body">
        <h5 className="card-title mb-3">Tambah Server / Task Baru</h5>
        <form onSubmit={save}>
          <div className="mb-3">
            <label className="form-label">Title / Nama Server</label>
            <input
              type="text"
              className="form-control"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Description</label>
            <input
              type="text"
              className="form-control"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-primary">
            Simpan
          </button>
        </form>
      </div>
    </div>
  );
}

export default ServerForm;
