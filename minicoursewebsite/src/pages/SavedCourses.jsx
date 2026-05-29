function SavedCourses({ savedCourses }) {
  return (
    <div>
      <h1>Saved Courses</h1>

      {savedCourses.length === 0 ? (
        <h2>No Saved Courses</h2>
      ) : (
        savedCourses.map((course) => (
          <div
            key={course.id}
            style={{
              border: "1px solid black",
              margin: "10px",
              padding: "10px",
            }}
          >
            <h2>{course.title}</h2>

            <p>{course.duration}</p>

            <p>{course.level}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default SavedCourses;