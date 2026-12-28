
import { useState } from "react";

import Header from "./components/Header";
import StudentList from "./components/StudentList";
import StudentDetails from "./components/StudentDetails";
import Modal from "./components/Modal";

import "./App.css";

function App() {

  const students = [
    {
      name: "Rahul",
      regNo: "101",
      department: "CSE",
      cgpa: 9.2,
      status: "Excellent"
    },
    {
      name: "Priya",
      regNo: "102",
      department: "AIML",
      cgpa: 8.8,
      status: "Good"
    },
    {
      name: "Arjun",
      regNo: "103",
      department: "ECE",
      cgpa: 7.9,
      status: "Average"
    },
    {
      name: "Sneha",
      regNo: "104",
      department: "IT",
      cgpa: 9.5,
      status: "Excellent"
    }
  ];

  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  function handleView(student) {
    setSelectedStudent(student);
    setIsOpen(true);
  }

  function handleClose() {
    setIsOpen(false);
    setSelectedStudent(null);
  }

  return (
    <div>
      <Header />

      <h2 className="section-title">Student Records</h2>

      <StudentList
        students={students}
        onView={handleView}
      />

      <Modal open={isOpen} onClose={handleClose}>
        <StudentDetails student={selectedStudent} />
      </Modal>
    </div>
  );
}

export default App;
