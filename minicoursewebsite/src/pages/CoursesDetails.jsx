import { useParams } from "react-router-dom";

function CourseDetails() {

  const { courseId } = useParams();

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

  const course = courses.find(
    (item) => item.id === Number(courseId)
  );

  if (!course) {
    return <h2>Course Not Found</h2>;
  }

  return (
    <div>
      <h1>Course Details</h1>

      <h2>{course.title}</h2>

      <p>Category: {course.category}</p>

      <p>Duration: {course.duration}</p>

      <p>Level: {course.level}</p>

      <p>Price: ₹{course.price}</p>

      <p>Description: {course.description}</p>
    </div>
  );
}

export default CourseDetails;
