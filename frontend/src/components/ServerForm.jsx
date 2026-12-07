import { useEffect, useState } from "react";
import api from "../services/api";

function ServerForm({
  editingTask,
  setEditingTask,
  loadTasks
}) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // SAAT MODE EDIT
  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description);
    } else {
      setTitle("");
      setDescription("");
    }
  }, [editingTask]);

  const save = async (e) => {
    e.preventDefault();
    try {
      if (editingTask) {
        await api.put(`/tasks/${editingTask.id}`, {
          title,
          description,
          status: editingTask.status
        });
        setEditingTask(null);
      } else {
        await api.post("/tasks", {
          title,
          description
        });
      }
      setTitle("");
      setDescription("");
      loadTasks();
    } catch (error) {
      console.error("Gagal menyimpan data:", error);
    }
  };

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-body">
        <h5 className="card-title mb-3">
          {editingTask ? "Edit Server / Task" : "Tambah Server / Task Baru"}
        </h5>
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
          <button type="submit" className="btn btn-primary me-2">
            {editingTask ? "Update" : "Simpan"}
          </button>
          {editingTask && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setEditingTask(null);
                setTitle("");
                setDescription("");
              }}
            >
              Batal
            </button>
          )}
        </form>
      </div>
    </div>
  );
}

export default ServerForm;
