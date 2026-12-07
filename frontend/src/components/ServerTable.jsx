import api from "../services/api";

function ServerTable({
  tasks,
  loading,
  onEdit,
  loadTasks
}) {
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Yakin ingin menghapus task ini?");
    if (!confirmDelete) return;
    try {
      await api.delete(`/tasks/${id}`);
      await loadTasks();
    } catch (error) {
      console.error("Gagal menghapus data:", error);
    }
  };

  if (loading) {
    return <div className="text-center my-4">Memuat data...</div>;
  }

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h5 className="card-title mb-3">Server List</h5>
        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Task / Nama Server</th>
                <th>Description</th>
                <th>Status</th>
                <th className="text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {tasks.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center text-muted">
                    Belum ada data server.
                  </td>
                </tr>
              ) : (
                tasks.map((task) => (
                  <tr key={task.id || task._id}>
                    <td>{task.id || task._id}</td>
                    <td>{task.title || task.name}</td>
                    <td>{task.description || "-"}</td>
                    <td>
                      <span className={`badge ${task.completed ? "bg-success" : "bg-warning text-dark"}`}>
                        {task.completed ? "Running" : "Pending"}
                      </span>
                    </td>
                    <td className="text-center">
                      <button
                        className="btn btn-sm btn-warning me-2"
                        onClick={() => onEdit(task)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(task.id || task._id)}
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ServerTable;
