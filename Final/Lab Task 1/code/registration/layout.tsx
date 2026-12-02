import { courseHref } from "./lib/course-url";
import Link from "next/link";
import type { ReactNode } from "react";
import { student } from "./data";
import "./registration.css";

export default function RegistrationLayout({ children }: { children: ReactNode }) {
  return (
    <div className="portal">
      <header>
        <div className="bar">
          <strong>AIUB <span>/ Course registration</span></strong>
          <nav aria-label="Registration">
            <Link href="/registration">Home</Link>
            <Link href="/registration/courses">Courses</Link>
            <Link href={courseHref("CSC 2211")}>Course detail</Link>
            <Link href="/registration/register">Register</Link>
          </nav>
        </div>
      </header>
      <main>
        <section className="student" aria-label="Student information">
          <strong>{student.name}</strong>
          <span>ID {student.id}</span>
          <span>Completed courses: {student.completed.join(", ")}</span>
        </section>
        {children}
      </main>
    </div>
  );
}
