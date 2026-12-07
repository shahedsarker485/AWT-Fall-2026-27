import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, student, MAX_SEATS } from "../../data";

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const course = initialCourses.find((c) => c.code.replace(" ", "-") === code);

  if (!course) {
    notFound();
  }

  const missing = course.prereq.find((p) => !student.completed.includes(p));

  return (
    <main className="reg-main">
      <h1>{course.code}</h1>
      <h2>{course.name}</h2>
      <p>Credits: {course.credits}</p>
      <p>Prerequisite: {course.prereq.length === 0 ? "None" : course.prereq.join(", ")}</p>
      <p>
        Seats: {course.enrolled} / {MAX_SEATS}
      </p>

      {missing ? (
        <p className="msg-error">Not eligible: missing {missing}</p>
      ) : (
        <p className="msg-success">Eligible</p>
      )}

      <Link href="/registration/courses">Back to courses</Link>
    </main>
  );
}