function DashboardCard({ title, value, color }) {
  return (
    <div className={`card text-white bg-${color} mb-3 shadow-sm`}>
      <div className="card-body text-center">
        <h5 className="card-title">{title}</h5>
        <h3>{value}</h3>
      </div>
    </div>
  );
}

export default DashboardCard;
