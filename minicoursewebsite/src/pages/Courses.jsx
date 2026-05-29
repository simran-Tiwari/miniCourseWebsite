import { Link } from "react-router-dom";

function Courses({ saveCourse }) {

  const courses = [
    {
      id: 1,
      title: "React",
      category: "Frontend",
      duration: "4 weeks",
      level: "Intermediate",
      price: "2000",
      description: "Learn Advance React",
    },

    {
      id: 2,
      title: "JavaScript",
      category: "Frontend",
      duration: "3 weeks",
      level: "Beginner",
      price: "1000",
      description: "Learn ES6 concept",
    },

    {
      id: 3,
      title: "Node",
      category: "Backend",
      duration: "2 weeks",
      level: "Advanced",
      price: "3000",
      description: "Build backend APIs",
    },
  ];

  return (
    <div>
      <h1>Courses Page</h1>

      {courses.map((course) => (
        <div
          key={course.id}
          style={{
            border: "1px solid black",
            margin: "10px",
            padding: "10px",
          }}
        >
          <h2>{course.title}</h2>

          <p>Duration: {course.duration}</p>

          <p>Level: {course.level}</p>

          <Link to={`/courses/${course.id}`}>
            <button>View Details</button>
          </Link>

          <button
            onClick={() => saveCourse(course)}
            style={{ marginLeft: "10px" }}
          >
            Save Course
          </button>
        </div>
      ))}
    </div>
  );
}

export default Courses;