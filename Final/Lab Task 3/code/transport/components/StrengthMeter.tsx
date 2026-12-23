import { passwordLevel } from "../validate";

export default function StrengthMeter({ password }: { password: string }) {
  const level = passwordLevel(password);

  let bar = "h-1.5 w-1/3 rounded-full bg-red-500";
  let label = "Weak";

  if (level === "medium") {
    bar = "h-1.5 w-2/3 rounded-full bg-yellow-400";
    label = "Medium";
  }

  if (level === "strong") {
    bar = "h-1.5 w-full rounded-full bg-green-600";
    label = "Strong";
  }

  return (
    <div className="mt-2">
      <div className="h-1.5 rounded-full bg-gray-200">
        {password && <div className={bar} />}
      </div>
      <p className="mt-1 text-xs text-gray-500">
        {password ? "Password strength: " + label : "8+ characters, uppercase letter and number"}
      </p>
    </div>
  );
}
