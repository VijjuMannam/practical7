
import StudentCard from "./StudentCard";

function StudentList({ students, onView }) {
  return (
    <div className="student-list">
      {students.map((student) => (
        <StudentCard
          key={student.regNo}
          student={student}
          onView={onView}
        />
      ))}
    </div>
  );
}

export default StudentList;
