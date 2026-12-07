import { useEffect, useState } from "react";
import DashboardCard from "../components/DashboardCard";
import ServerForm from "../components/ServerForm";
import ServerTable from "../components/ServerTable";
import api from "../services/api";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(false);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const response = await api.get("/tasks");
      setTasks(response.data);
    } catch (error) {
      console.error("Gagal memuat data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Dashboard</h2>

      {/* Baris untuk Kartu Statistik */}
      <div className="row">
        <div className="col-md-3">
          <DashboardCard title="Total" value={tasks.length} color="primary" />
        </div>
        <div className="col-md-3">
          <DashboardCard title="Running" value={tasks.filter(t => t.completed).length} color="success" />
        </div>
        <div className="col-md-3">
          <DashboardCard title="Stopped" value={tasks.filter(t => !t.completed).length} color="danger" />
        </div>
        <div className="col-md-3">
          <DashboardCard title="Maintenance" value="1" color="warning" />
        </div>
      </div>

      {/* Form Tambah/Edit Data & Tabel Server */}
      <div className="row mt-4">
        <div className="col-md-12">
          <ServerForm 
            loadTasks={loadTasks} 
            editingTask={editingTask} 
            setEditingTask={setEditingTask} 
          />
          <ServerTable 
            tasks={tasks} 
            loadTasks={loadTasks} 
            onEdit={(task) => setEditingTask(task)} 
            loading={loading} 
          />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
