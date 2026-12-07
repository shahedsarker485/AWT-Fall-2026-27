"use client";

import { useState } from "react";
import {
  initialCourses,
  student,
  MAX_CREDITS,
  MAX_SEATS,
  type Course,
} from "../data";

type Message = { text: string; type: "success" | "error" } | null;

type CourseRowProps = {
  course: Course;
  onTake: (code: string) => void;
};

function CourseRow({ course, onTake }: CourseRowProps) {
  return (
    <tr>
      <td>{course.code}</td>
      <td>{course.name}</td>
      <td>{course.credits}</td>
      <td>{course.prereq.length === 0 ? "None" : course.prereq.join(", ")}</td>
      <td>
        {course.enrolled} / {MAX_SEATS}
      </td>
      <td>
        {course.enrolled >= MAX_SEATS ? (
          <span className="full">FULL</span>
        ) : (
          <span>{MAX_SEATS - course.enrolled} seats left</span>
        )}
      </td>
      <td>
        <button className="btn" onClick={() => onTake(course.code)}>
          Take
        </button>
      </td>
    </tr>
  );
}

type RegisteredListProps = {
  registered: Course[];
  totalCredits: number;
  onDrop: (code: string) => void;
};

function RegisteredList({ registered, totalCredits, onDrop }: RegisteredListProps) {
  return (
    <div>
      <h2>Registered Courses</h2>
      {registered.length === 0 ? (
        <p>No courses registered yet.</p>
      ) : (
        <ul>
          {registered.map((c) => (
            <li key={c.code}>
              {c.code} - {c.name} ({c.credits} cr){" "}
              <button className="btn" onClick={() => onDrop(c.code)}>
                Drop
              </button>
            </li>
          ))}
        </ul>
      )}
      <p>
        <b>
          Total credits: {totalCredits} / {MAX_CREDITS}
        </b>
      </p>
    </div>
  );
}

export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState<Message>(null);

  const totalCredits = registered.reduce((sum, c) => sum + c.credits, 0);

  function handleTake(code: string) {
    const course = courses.find((c) => c.code === code);
    if (!course) return;

    // Rule 1: duplicate
    if (registered.some((c) => c.code === code)) {
      setMessage({ text: `You have already taken ${code}.`, type: "error" });
      return;
    }

    // Rule 2: prerequisite
    const missing = course.prereq.find((p) => !student.completed.includes(p));
    if (missing) {
      setMessage({
        text: `Cannot take ${code}. Prerequisite not completed: ${missing}.`,
        type: "error",
      });
      return;
    }

    // Rule 3: seat limit
    if (course.enrolled >= MAX_SEATS) {
      setMessage({
        text: `${code} is FULL (${MAX_SEATS}/${MAX_SEATS}).`,
        type: "error",
      });
      return;
    }

    // Rule 4: credit limit
    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage({
        text: `Cannot take ${code}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`,
        type: "error",
      });
      return;
    }

    // All rules passed
    setRegistered([...registered, course]);
    setCourses(
      courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled + 1 } : c))
    );
    setMessage({ text: `${code} registered successfully.`, type: "success" });
  }

  function handleDrop(code: string) {
    setRegistered(registered.filter((c) => c.code !== code));
    setCourses(
      courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled - 1 } : c))
    );
    setMessage(null);  }

  return (
    <main className="reg-main">
      <h1>Register Courses</h1>

      {message && (
        <p className={message.type === "success" ? "msg-success" : "msg-error"}>
          {message.text}
        </p>
      )}

      <RegisteredList
        registered={registered}
        totalCredits={totalCredits}
        onDrop={handleDrop}
      />

      <h2>Offered Courses</h2>
      <table>
        <thead>
          <tr>
            <th>Code</th>
            <th>Name</th>
            <th>Credits</th>
            <th>Prerequisite</th>
            <th>Seats</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((c) => (
            <CourseRow key={c.code} course={c} onTake={handleTake} />
          ))}
        </tbody>
      </table>
    </main>
  );
}