import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";

export default function HomePage() {
  return (
    <main className="reg-main">
      <h1>Welcome, {student.name}</h1>
      <p>Student ID: {student.id}</p>

      <h2>Completed courses</h2>
      <ul>
        {student.completed.map((code) => (
          <li key={code}>{code}</li>
        ))}
      </ul>

      <h2>Registration rules</h2>
      <ol>
        <li>No duplicate: you cannot take the same course twice.</li>
        <li>Prerequisite: every prerequisite must be completed.</li>
        <li>Seat limit: the course must have fewer than {MAX_SEATS} students.</li>
        <li>Credit limit: total credits cannot go above {MAX_CREDITS}.</li>
      </ol>

      <Link href="/registration/register" className="btn">
        Start Registration
      </Link>
    </main>
  );
}