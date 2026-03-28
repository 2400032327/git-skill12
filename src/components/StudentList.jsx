import axios from "axios";
import { useEffect, useState } from "react";

function StudentList() {

  const [students,setStudents]=useState([]);

  useEffect(()=>{
    loadStudents();
  },[]);

  const loadStudents=()=>{
    axios.get("http://localhost:8080/students")
    .then(res=>{
      setStudents(res.data);
    });
  };

  const deleteStudent=(id)=>{
    axios.delete("http://localhost:8080/students/"+id)
    .then(()=>{
      loadStudents();
    });
  };

  return(
    <div>
      <h2>Student List</h2>

      <table border="1" style={{ margin: "auto", width: "80%" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s)=>(
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.course}</td>
              <td>
                <button style={{background:"blue",color:"white"}}>Edit</button>
                <button 
                  style={{background:"red",color:"white",marginLeft:"5px"}}
                  onClick={()=>deleteStudent(s.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}

export default StudentList;