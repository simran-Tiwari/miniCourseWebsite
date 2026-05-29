import "./App.css";
import { Route, Routes } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Courses from "./pages/Courses";
import CourseDetails from "./pages/CoursesDetails";
import SavedCourses from "./pages/SavedCourses";
import NotFound from "./pages/NotFound";

export default function App() {
  const [savedCourses, setSavedCourses] = useState([]);

  function saveCourse(course) {
    const alreadySaved = savedCourses.find(
      (item) => item.id === course.id
    );

    if (!alreadySaved) {
      setSavedCourses([...savedCourses, course]);
    }
  }

  return (
    <div className="App">
      <Navbar savedCount={savedCourses.length} />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/courses"
          element={<Courses saveCourse={saveCourse} />}
        />

        <Route
          path="/courses/:courseId"
          element={<CourseDetails />}
        />

        <Route
          path="/saved"
          element={<SavedCourses savedCourses={savedCourses} />}
        />

        <Route path="/about" element={<About />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}