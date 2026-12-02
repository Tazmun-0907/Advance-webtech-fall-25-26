import { MAX_SEATS } from "../../data";

export function SeatStatus({ enrolled }: { enrolled: number }) {
  const left = MAX_SEATS - enrolled;
  return (
    <span className="seat">
      {enrolled}/{MAX_SEATS}
      <span className={left === 0 ? "full" : "available"}>
        {left === 0 ? "FULL" : left === 1 ? "1 seat left" : `${left} seats left`}
      </span>
    </span>
  );
}
