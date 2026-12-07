import DashboardCard from "../components/DashboardCard";
import ServerTable from "../components/ServerTable";
import ServerForm from "../components/ServerForm";

function Dashboard() {
  return (
    <div>
      <h2 className="mb-4">Dashboard</h2>

      {/* Baris untuk Kartu Statistik */}
      <div className="row">
        <div className="col-md-3">
          <DashboardCard title="Total" value="12" color="primary" />
        </div>
        <div className="col-md-3">
          <DashboardCard title="Running" value="8" color="success" />
        </div>
        <div className="col-md-3">
          <DashboardCard title="Stopped" value="3" color="danger" />
        </div>
        <div className="col-md-3">
          <DashboardCard title="Maintenance" value="1" color="warning" />
        </div>
      </div>

      {/* Form Tambah Data & Tabel Server */}
      <div className="row mt-4">
        <div className="col-md-12">
          <ServerForm />
          <ServerTable />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
