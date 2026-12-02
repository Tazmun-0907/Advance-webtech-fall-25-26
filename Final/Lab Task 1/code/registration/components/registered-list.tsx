import { MAX_CREDITS, type Course } from "../data";

type RegisteredListProps = {
  courses: Course[];
  totalCredits: number;
  onDrop: (code: string) => void;
};

export default function RegisteredList({ courses, totalCredits, onDrop }: RegisteredListProps) {
  return (
    <section className="panel registered">
      <h2>Registered courses</h2>
      <p className="total">Total credits: {totalCredits} / {MAX_CREDITS}</p>
      {courses.length === 0 ? (
        <p>No courses registered yet.</p>
      ) : (
        <ul>
          {courses.map((course) => (
            <li key={course.code}>
              <div>
                <strong>{course.code}</strong> · {course.credits} cr
                <small>{course.name}</small>
              </div>
              <button className="drop" onClick={() => onDrop(course.code)}>Drop</button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
