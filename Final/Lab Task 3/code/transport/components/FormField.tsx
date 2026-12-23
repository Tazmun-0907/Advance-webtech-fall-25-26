type Props = {
  label?: string;
  htmlFor?: string;
  error?: string;
  touched?: boolean;
  children: React.ReactNode;
};

export default function FormField({ label, htmlFor, error, touched, children }: Props) {
  return (
    <div className="min-w-0">
      {label && (
        <label htmlFor={htmlFor} className="mb-1 block text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      {children}
      {touched && error && (
        <p className="mt-1 text-xs text-red-600">{error}</p>
      )}
    </div>
  );
}
