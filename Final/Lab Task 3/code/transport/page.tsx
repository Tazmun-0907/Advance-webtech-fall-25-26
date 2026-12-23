"use client";

const TRANSIT_KEY = "AWT-26";

import { useState } from "react";
import Link from "next/link";
import FormField from "./components/FormField";
import StrengthMeter from "./components/StrengthMeter";
import PassCard from "./components/PassCard";
import { emptyForm, FormValues, FormFaults, validate } from "./validate";

const routes = ["Uttara", "Mirpur", "Dhanmondi", "Banasree", "Mohammadpur"];
const pickupSlots = ["7:00 AM", "8:30 AM", "10:00 AM"];

const inputClass =
  "w-full rounded border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200";

export default function TransportPage() {
  const [values, setValues] = useState<FormValues>(emptyForm);
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [formFaults, setFormFaults] = useState<FormFaults>(validate(emptyForm));
  const [showPass, setShowPass] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const errorCount = Object.keys(formFaults).length;
  const hasTouchedField = Object.values(touched).some(Boolean);
  const formIsValid = errorCount === 0;

  function changeValue<K extends keyof FormValues>(field: K, value: FormValues[K]) {
    const updatedValues = { ...values, [field]: value };
    setValues(updatedValues);
    setFormFaults(validate(updatedValues));
  }

  function touchField(field: keyof FormValues) {
    setTouched((current) => ({ ...current, [field]: true }));
    setFormFaults(validate(values));
  }

  function inputStyle(field: keyof FormValues) {
    if (touched[field] && formFaults[field]) {
      return "w-full rounded border border-red-500 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:ring-2 focus:ring-red-200";
    }
    if (touched[field] && !formFaults[field]) {
      return "w-full rounded border border-green-600 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:ring-2 focus:ring-green-200";
    }
    return inputClass;
  }

  function resetForm() {
    setValues(emptyForm);
    setTouched({});
    setFormFaults(validate(emptyForm));
    setShowPass(false);
    setShowPassword(false);
  }

  function submitForm(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const allTouched: Partial<Record<keyof FormValues, boolean>> = {};
    Object.keys(emptyForm).forEach((key) => {
      allTouched[key as keyof FormValues] = true;
    });
    setTouched(allTouched);

    const currentFaults = validate(values);
    setFormFaults(currentFaults);

    if (Object.keys(currentFaults).length === 0) {
      setShowPass(true);
    }
  }

  if (showPass) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-100 px-4 py-8">
        <PassCard
          name={values.fullName}
          studentId={values.studentId}
          route={values.route}
          pickupSlot={values.pickupSlot}
          months={Number(values.months)}
          onApplyAgain={resetForm}
        />
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100 px-4 py-6">
      <section className="w-full max-w-3xl overflow-hidden rounded-lg bg-white shadow-md">
        <header className="bg-blue-800 px-5 py-5 text-white sm:px-7">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-sm text-blue-100">AIUB | Transport Office</p>
              <h1 className="mt-1 text-2xl font-bold">Bus Pass Application</h1>
            </div>
            <Link href="/" className="text-sm underline underline-offset-4 hover:text-blue-200">
              Home
            </Link>
          </div>
        </header>

        <form onSubmit={submitForm} noValidate className="space-y-5 p-5 sm:px-7">
          <section>
            <h2 className="mb-3 border-b border-gray-200 pb-2 text-sm font-semibold text-blue-800">
              Personal details
            </h2>
            <div className="grid grid-cols-1 gap-x-5 gap-y-3 md:grid-cols-2">
              <FormField htmlFor="fullName" label="Full Name" error={formFaults.fullName} touched={touched.fullName}>
                <input id="fullName" value={values.fullName} onChange={(e) => changeValue("fullName", e.target.value)} onBlur={() => touchField("fullName")} className={inputStyle("fullName")} placeholder="Enter your full name" />
              </FormField>

              <FormField htmlFor="studentId" label="Student ID" error={formFaults.studentId} touched={touched.studentId}>
                <input id="studentId" value={values.studentId} onChange={(e) => changeValue("studentId", e.target.value)} onBlur={() => touchField("studentId")} className={inputStyle("studentId")} placeholder="23-51234-1" />
              </FormField>

              <FormField htmlFor="email" label="AIUB Email" error={formFaults.email} touched={touched.email}>
                <input id="email" type="email" value={values.email} onChange={(e) => changeValue("email", e.target.value)} onBlur={() => touchField("email")} className={inputStyle("email")} placeholder="name@student.aiub.edu" />
              </FormField>

              <FormField htmlFor="mobile" label="Mobile" error={formFaults.mobile} touched={touched.mobile}>
                <input id="mobile" type="tel" value={values.mobile} onChange={(e) => changeValue("mobile", e.target.value)} onBlur={() => touchField("mobile")} className={inputStyle("mobile")} placeholder="01XXXXXXXXX" inputMode="numeric" />
              </FormField>
            </div>
          </section>

          <section>
            <div className="mb-3 flex flex-wrap justify-between gap-1 border-b border-gray-200 pb-2">
              <h2 className="text-sm font-semibold text-blue-800">Transport details</h2>
              <p className="text-sm text-gray-600">1,500 Tk / month</p>
            </div>
            <div className="grid grid-cols-1 gap-x-5 gap-y-3 md:grid-cols-2">
              <FormField htmlFor="route" label="Route" error={formFaults.route} touched={touched.route}>
                <select id="route" value={values.route} onChange={(e) => changeValue("route", e.target.value)} onBlur={() => touchField("route")} className={inputStyle("route")}>
                  <option value="">Select a route</option>
                  {routes.map((route) => <option key={route} value={route}>{route}</option>)}
                </select>
              </FormField>

              <FormField htmlFor="months" label="Months" error={formFaults.months} touched={touched.months}>
                <input id="months" type="number" min="1" max="6" step="1" value={values.months} onChange={(e) => changeValue("months", e.target.value)} onBlur={() => touchField("months")} className={inputStyle("months")} placeholder="Enter 1 to 6" />
              </FormField>

              <div className="md:col-span-2">
                <FormField label="Pickup Slot" error={formFaults.pickupSlot} touched={touched.pickupSlot}>
                  <div role="group" aria-label="Pickup slot" className="flex flex-wrap gap-x-6 gap-y-2 rounded border border-gray-200 bg-gray-50 px-3 py-2">
                    {pickupSlots.map((slot) => (
                      <label key={slot} className="flex items-center gap-2 text-sm text-slate-700">
                        <input type="radio" name="pickupSlot" value={slot} checked={values.pickupSlot === slot} onChange={(e) => changeValue("pickupSlot", e.target.value)} onBlur={() => touchField("pickupSlot")} className="h-4 w-4 accent-blue-600" />
                        {slot}
                      </label>
                    ))}
                  </div>
                </FormField>
              </div>
            </div>
          </section>

          <section>
            <h2 className="mb-3 border-b border-gray-200 pb-2 text-sm font-semibold text-blue-800">
              Set password
            </h2>
            <div className="grid grid-cols-1 gap-x-5 gap-y-3 md:grid-cols-2">
              <FormField htmlFor="password" label="Password" error={formFaults.password} touched={touched.password}>
                <input id="password" autoComplete="new-password" type={showPassword ? "text" : "password"} value={values.password} onChange={(e) => changeValue("password", e.target.value)} onBlur={() => touchField("password")} className={inputStyle("password")} placeholder="Create a password" />
                <StrengthMeter password={values.password} />
              </FormField>

              <FormField htmlFor="confirmPassword" label="Confirm Password" error={formFaults.confirmPassword} touched={touched.confirmPassword}>
                <input id="confirmPassword" autoComplete="new-password" type={showPassword ? "text" : "password"} value={values.confirmPassword} onChange={(e) => changeValue("confirmPassword", e.target.value)} onBlur={() => touchField("confirmPassword")} className={inputStyle("confirmPassword")} placeholder="Enter password again" />
              </FormField>
            </div>
            <label className="mt-2 flex items-center gap-2 text-sm text-gray-600">
              <input type="checkbox" checked={showPassword} onChange={(e) => setShowPassword(e.target.checked)} className="h-4 w-4 accent-blue-700" />
              Show passwords
            </label>
          </section>

          <div className="border-t border-gray-200 pt-4">
            <FormField error={formFaults.terms} touched={touched.terms}>
              <label className="flex items-start gap-2 text-sm text-gray-700">
                <input type="checkbox" checked={values.terms} onChange={(e) => changeValue("terms", e.target.checked)} onBlur={() => touchField("terms")} className="mt-1 h-4 w-4 shrink-0 accent-blue-700" />
                I accept the AIUB transport rules.
              </label>
            </FormField>

            {hasTouchedField && errorCount > 0 && (
              <p className="mt-3 text-sm text-red-600">
                {errorCount} {errorCount === 1 ? "field needs" : "fields need"} attention
              </p>
            )}

            <button type="submit" disabled={!formIsValid} className="mt-4 w-full rounded bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-600">
              Apply
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
