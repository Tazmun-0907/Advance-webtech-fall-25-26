import Link from "next/link";
import type { Course } from "../data";
import { SeatStatus } from "./ui/seat-status";
import { courseHref } from "../lib/course-url";

type CourseTableProps = {
  courses: Course[];
  onTake?: (course: Course) => void;
};

export default function CourseTable({ courses, onTake }: CourseTableProps) {
  return (
    <div className="table-wrap">
      <table aria-label="Offered courses">
        <thead>
          <tr>
            <th>Code</th><th>Course name</th><th>Credits</th><th>Prerequisite</th><th>Seats</th>
            {onTake && <th>Action</th>}
          </tr>
        </thead>
        <tbody>
          {courses.map((course) => (
            <tr key={course.code}>
              <th scope="row">
                <Link href={courseHref(course.code)}>
                  {course.code}
                </Link>
              </th>
              <td>{course.name}</td>
              <td>{course.credits}</td>
              <td>{course.prereq.join(", ") || "None"}</td>
              <td><SeatStatus enrolled={course.enrolled} /></td>
              {onTake && <td><button onClick={() => onTake(course)}>Take</button></td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
