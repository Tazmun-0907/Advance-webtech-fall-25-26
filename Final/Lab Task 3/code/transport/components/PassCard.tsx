type Props = {
  name: string;
  studentId: string;
  route: string;
  pickupSlot: string;
  months: number;
  onApplyAgain: () => void;
};

export default function PassCard({ name, studentId, route, pickupSlot, months, onApplyAgain }: Props) {
  const totalFare = 1500 * months;

  return (
    <section className="w-full max-w-md rounded-lg border-t-8 border-green-600 bg-white p-6 shadow-md">
      <div className="border-b border-gray-200 pb-4 text-center">
        <p className="font-medium text-green-700">Application successful</p>
        <h1 className="mt-2 text-xl font-bold text-gray-900">AIUB Transport Pass</h1>
      </div>

      <table className="mt-4 w-full table-fixed text-left text-sm">
        <tbody>
          <tr className="bg-gray-50">
            <th className="w-2/5 p-3 font-medium text-gray-600">Name</th>
            <td className="break-words p-3">{name}</td>
          </tr>
          <tr>
            <th className="p-3 font-medium text-gray-600">Student ID</th>
            <td className="break-words p-3">{studentId}</td>
          </tr>
          <tr className="bg-gray-50">
            <th className="p-3 font-medium text-gray-600">Route</th>
            <td className="p-3">{route}</td>
          </tr>
          <tr>
            <th className="p-3 font-medium text-gray-600">Pickup slot</th>
            <td className="p-3">{pickupSlot}</td>
          </tr>
          <tr className="bg-gray-50">
            <th className="p-3 font-medium text-gray-600">Months</th>
            <td className="p-3">{months}</td>
          </tr>
        </tbody>
      </table>

      <div className="my-5 border-y border-gray-200 py-3 text-center">
        <p className="text-sm text-gray-600">Total fare payable</p>
        <p className="mt-1 text-2xl font-bold text-gray-900">{totalFare.toLocaleString("en-BD")} Tk</p>
      </div>

      <button type="button" onClick={onApplyAgain} className="w-full rounded bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800">
        Apply again
      </button>
    </section>
  );
}
