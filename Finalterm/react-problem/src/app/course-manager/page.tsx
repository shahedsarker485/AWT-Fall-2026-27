"use client";

import { useEffect, useState } from "react";

type Course = {
  id: number;
  name: string;
  students: number;
};

const initialCourses: Course[] = [
  { id: 1, name: "Web Technologies", students: 40 },
  { id: 2, name: "Data Structures", students: 35 },
  { id: 3, name: "Machine Learning", students: 0 },
];

// Step 1: Header component
function Header() {
  return <h1>Course Manager ⚛️</h1>;
}

// Step 2 + 3: Props আর Popular badge
function CourseCard({ name, students }: { name: string; students: number }) {
  return (
    <div
      style={{
        border: "1px solid #888",
        borderRadius: 8,
        padding: 12,
        marginBottom: 10,
        maxWidth: 400,
      }}
    >
      <h3>{name}</h3>
      <p>
        {students} students {students >= 40 && <span>🔥 Popular</span>}
      </p>
    </div>
  );
}

export default function CourseManagerPage() {
  // Step 5: State
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [name, setName] = useState("");
  // Step 7: Hide/Show এর জন্য boolean state
  const [showList, setShowList] = useState(true);

  // Step 8: ব্রাউজার ট্যাবের title
  useEffect(() => {
    document.title = `Courses: ${courses.length}`;
  }, [courses]);

  // Step 6: নতুন course যোগ করা
  function handleAdd() {
    if (name.trim() === "") return; // খালি নাম হলে কিছু হবে না

    const newCourse: Course = {
      id: Date.now(),
      name: name.trim(),
      students: 0,
    };
    setCourses([...courses, newCourse]);
    setName("");
  }

  return (
    <main style={{ padding: 24 }}>
      <Header />
      <p>Total courses: {courses.length}</p>

      <div style={{ margin: "16px 0" }}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="New course name"
          style={{ padding: 6, marginRight: 8 }}
        />
        <button onClick={handleAdd} style={{ marginRight: 8 }}>
          Add
        </button>
        <button onClick={() => setShowList(!showList)}>
          {showList ? "Hide" : "Show"}
        </button>
      </div>

      {showList && (
        <div>
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              name={course.name}
              students={course.students}
            />
          ))}
        </div>
      )}
    </main>
  );
}