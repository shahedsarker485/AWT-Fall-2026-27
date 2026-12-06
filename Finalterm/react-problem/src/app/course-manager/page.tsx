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

function Header() {
  return (
    <h1 className="text-3xl font-bold text-indigo-400">Course Manager ⚛️</h1>
  );
}

type CourseCardProps = {
  name: string;
  students: number;
  onAddStudent: () => void;
  onDelete: () => void;
};

function CourseCard({ name, students, onAddStudent, onDelete }: CourseCardProps) {
  return (
    <div className="mb-3 rounded-xl border border-slate-700 bg-slate-800 p-4 shadow">
      <h3 className="text-lg font-semibold text-white">{name}</h3>
      <p className="mb-3 text-slate-300">
        {students} students{" "}
                       {students >= 40 && (
          <span className="ml-2 rounded-full bg-orange-500/20 px-2 py-0.5 text-sm text-orange-400">
            🔥 Popular
          </span>
        )}
        {students < 40 && (
          <span className="ml-2 rounded-full bg-slate-600/40 px-2 py-0.5 text-sm text-slate-300">
            Less Popular
          </span>
        )}
      </p>
      <button
        onClick={onAddStudent}
        className="mr-2 rounded-lg bg-emerald-600 px-3 py-1 text-sm text-white hover:bg-emerald-500"
      >
        +1 student
      </button>
      <button
        onClick={onDelete}
        className="rounded-lg bg-red-600 px-3 py-1 text-sm text-white hover:bg-red-500"
      >
        Delete
      </button>
    </div>
  );
}

export default function CourseManagerPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [name, setName] = useState("");
  const [showList, setShowList] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    document.title = `Courses: ${courses.length}`;
  }, [courses]);

  function handleAdd() {
    if (name.trim() === "") return;

    const newCourse: Course = {
      id: Date.now(),
      name: name.trim(),
      students: 0,
    };
    setCourses([...courses, newCourse]);
    setName("");
  }

  function handleAddStudent(id: number) {
    setCourses(
      courses.map((c) => (c.id === id ? { ...c, students: c.students + 1 } : c))
    );
  }

  function handleDelete(id: number) {
    setCourses(courses.filter((c) => c.id !== id));
  }

  const visibleCourses = courses.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="mx-auto max-w-xl p-6">
      <Header />
      <p className="mt-1 text-slate-400">Total courses: {courses.length}</p>

      <div className="my-5 flex gap-2">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="New course name"
          className="flex-1 rounded-lg border border-slate-600 bg-slate-900 px-3 py-2 text-white outline-none focus:border-indigo-400"
        />
        <button
          onClick={handleAdd}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-500"
        >
          Add
        </button>
        <button
          onClick={() => setShowList(!showList)}
          className="rounded-lg bg-slate-700 px-4 py-2 text-white hover:bg-slate-600"
        >
          {showList ? "Hide" : "Show"}
        </button>
      </div>

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search courses"
        className="mb-5 w-full rounded-lg border border-slate-600 bg-slate-900 px-3 py-2 text-white outline-none focus:border-indigo-400"
      />

      {showList && (
        <div>
          {courses.length === 0 && (
            <p className="text-slate-400">No courses yet</p>
          )}

          {visibleCourses.map((course) => (
            <CourseCard
              key={course.id}
              name={course.name}
              students={course.students}
              onAddStudent={() => handleAddStudent(course.id)}
              onDelete={() => handleDelete(course.id)}
            />
          ))}
        </div>
      )}
    </main>
  );
}