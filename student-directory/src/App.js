import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import ProfileList from "./components/ProfileList";
import Footer from "./components/Footer";

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Amina", track: "Frontend Development", bio: "Learning React and building interfaces", skillLevel: "Beginner", isActive: true },
    { id: 2, name: "Kofi", track: "Backend Development", bio: "Working with APIs and databases", skillLevel: "Intermediate", isActive: false },
    { id: 3, name: "Amara", track: "Cybersecurity", bio: "Protecting digital assets and networks", skillLevel: "Advanced", isActive: true },
    { id: 4, name: "Aabida", track: "UI/UX Design", bio: "Designing user interfaces and experiences", skillLevel: "Beginner", isActive: false },
    { id: 5, name: "Shaahida", track: "Mobile Development", bio: "Building mobile applications", skillLevel: "Advanced", isActive: true },
    { id: 6, name: "Hamdia", track: "Fullstack Development", bio: "Building fullstack applications", skillLevel: "Intermediate", isActive: false },
  ]);

  function toggleActive(id) {
    setStudents((prevStudents) =>
      prevStudents.map((student) =>
        student.id === id
          ? { ...student, isActive: !student.isActive }
          : student
      )
    );
  }

  return (
    <div>
      <Header />
      <ProfileList students={students} toggleActive={toggleActive} />
      <Footer totalStudents={students.length} />
    </div>
  );
}

export default App;