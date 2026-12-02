import Link from "next/link";

export default function CourseNotFound() {
  return (
    <section className="panel">
      <h1>404 · Course not found</h1>
      <p>This course code does not appear in the offered courses.</p>
      <Link href="/registration/courses">Back to courses</Link>
    </section>
  );
}
