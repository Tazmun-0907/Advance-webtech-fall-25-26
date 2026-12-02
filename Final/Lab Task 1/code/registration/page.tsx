import Link from "next/link";
import { MAX_CREDITS, MAX_SEATS, student } from "./data";

export default function HomePage() {
  return (
    <section className="panel home">
      <h1>Welcome, {student.name}</h1>
      <h2>Course registration rules</h2>
      <ol className="rules">
        <li><strong>No duplicates.</strong> Take each course only once.</li>
        <li><strong>Prerequisites.</strong> Pass every listed prerequisite before taking a course.</li>
        <li><strong>Seats.</strong> A course accepts up to {MAX_SEATS} students.</li>
        <li><strong>Credits.</strong> Register for up to {MAX_CREDITS} credits in total.</li>
      </ol>
      <Link className="button" href="/registration/register">Start registration</Link>
    </section>
  );
}
