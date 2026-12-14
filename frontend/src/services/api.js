import api from "./services/api";
// Mengambil data
api.get("/tasks");
// Menambahkan data
api.post("/tasks");
// Memperbarui data
api.put("/tasks/1");
