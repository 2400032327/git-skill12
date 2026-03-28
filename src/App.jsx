import { useState } from "react";
import AddStudent from "./components/AddStudent";
import StudentList from "./components/StudentList";

function App() {
  const [tab, setTab] = useState("list");

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>Student Management System</h1>

      <button onClick={() => setTab("list")}>Student List</button>
      <button onClick={() => setTab("add")}>Add Student</button>

      <hr />

      {tab === "list" ? <StudentList /> : <AddStudent />}
    </div>
  );
}

export default App;