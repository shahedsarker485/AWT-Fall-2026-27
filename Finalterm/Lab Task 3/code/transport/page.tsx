"use client";

import { useEffect, useState } from "react";
import { validate, FormValues } from "./validate";
import FormField, { inputClass } from "./components/FormField";
import StrengthMeter from "./components/StrengthMeter";
import PassCard from "./components/PassCard";

const emptyValues: FormValues = {
  name: "",
  studentId: "",
  email: "",
  mobile: "",
  route: "",
  slot: "",
  months: "",
  password: "",
  confirmPassword: "",
  terms: false,
};

const routes = ["Uttara", "Mirpur", "Dhanmondi", "Banasree", "Mohammadpur"];
const slots = ["7:00 AM", "8:30 AM", "10:00 AM"];

export default function TransportPage() {
  const [values, setValues] = useState<FormValues>(emptyValues);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // show the saved application after a reload
  useEffect(() => {
    const saved = localStorage.getItem("lastApplication");
    if (saved) {
      setValues({ ...emptyValues, ...JSON.parse(saved) });
      setSubmitted(true);
    }
  }, []);

  const errors = validate(values);
  const errorCount = Object.keys(errors).length;
  const visibleCount = Object.keys(errors).filter((key) => touched[key]).length;

  function setField(field: keyof FormValues, value: string | boolean) {
    setValues({ ...values, [field]: value });
  }

  function touch(field: string) {
    setTouched({ ...touched, [field]: true });
  }

  function errorOf(field: string) {
    if (touched[field] && errors[field]) {
      return errors[field];
    }
    return "";
  }

  function classOf(field: string) {
    const hasError = touched[field] === true && errors[field] !== undefined;
    const isValid = touched[field] === true && errors[field] === undefined;
    return inputClass(hasError, isValid);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const allTouched: Record<string, boolean> = {};
    Object.keys(values).forEach((key) => {
      allTouched[key] = true;
    });
    setTouched(allTouched);

    if (Object.keys(validate(values)).length > 0) {
      return;
    }

    // the password is not saved
    const application = {
      name: values.name,
      studentId: values.studentId,
      route: values.route,
      slot: values.slot,
      months: values.months,
    };
    localStorage.setItem("lastApplication", JSON.stringify(application));
    setSubmitted(true);
  }

  function handleReset() {
    localStorage.removeItem("lastApplication");
    setValues(emptyValues);
    setTouched({});
    setSubmitted(false);
    setShowPassword(false);
    setShowConfirm(false);
  }

  const applyClass =
    errorCount > 0
      ? "w-full rounded-lg bg-gray-300 px-4 py-2 text-white cursor-not-allowed"
      : "w-full rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700";

  return (
    <div className="min-h-screen bg-slate-100 p-6 text-gray-900">
      <div className="mx-auto max-w-2xl rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="mb-6 text-2xl font-bold text-slate-800">
          AIUB Transport Pass
        </h1>

        {submitted ? (
          <PassCard
            name={values.name}
            studentId={values.studentId}
            route={values.route}
            slot={values.slot}
            months={Number(values.months)}
            onReset={handleReset}
          />
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 gap-x-6 md:grid-cols-2">
              <FormField label="Full Name" error={errorOf("name")}>
                <input
                  type="text"
                  value={values.name}
                  onChange={(e) => setField("name", e.target.value)}
                  onBlur={() => touch("name")}
                  className={classOf("name")}
                />
              </FormField>

              <FormField label="Student ID" error={errorOf("studentId")}>
                <input
                  type="text"
                  value={values.studentId}
                  onChange={(e) => setField("studentId", e.target.value)}
                  onBlur={() => touch("studentId")}
                  className={classOf("studentId")}
                />
              </FormField>

              <FormField label="AIUB Email" error={errorOf("email")}>
                <input
                  type="email"
                  value={values.email}
                  onChange={(e) => setField("email", e.target.value)}
                  onBlur={() => touch("email")}
                  className={classOf("email")}
                />
              </FormField>

              <FormField label="Mobile" error={errorOf("mobile")}>
                <input
                  type="tel"
                  value={values.mobile}
                  onChange={(e) => setField("mobile", e.target.value)}
                  onBlur={() => touch("mobile")}
                  className={classOf("mobile")}
                />
              </FormField>

              <FormField label="Route" error={errorOf("route")}>
                <select
                  value={values.route}
                  onChange={(e) => setField("route", e.target.value)}
                  onBlur={() => touch("route")}
                  className={classOf("route")}
                >
                  <option value="">Select a route</option>
                  {routes.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </FormField>

              <FormField label="Months" error={errorOf("months")}>
                <input
                  type="number"
                  value={values.months}
                  onChange={(e) => setField("months", e.target.value)}
                  onBlur={() => touch("months")}
                  className={classOf("months")}
                />
              </FormField>
            </div>

            <FormField label="Pickup Slot" error={errorOf("slot")}>
              <div className="flex flex-wrap gap-4">
                {slots.map((s) => (
                  <label key={s} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="slot"
                      value={s}
                      checked={values.slot === s}
                      onChange={(e) => setField("slot", e.target.value)}
                      onBlur={() => touch("slot")}
                    />
                    {s}
                  </label>
                ))}
              </div>
            </FormField>

            <div className="grid grid-cols-1 gap-x-6 md:grid-cols-2">
              <FormField label="Password" error={errorOf("password")}>
                <div className="flex gap-2">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={values.password}
                    onChange={(e) => setField("password", e.target.value)}
                    onBlur={() => touch("password")}
                    className={classOf("password")}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Show or hide password"
                  >
                    {showPassword ? "🙈" : "👁️"}
                  </button>
                </div>
              </FormField>

              <FormField
                label="Confirm Password"
                error={errorOf("confirmPassword")}
              >
                <div className="flex gap-2">
                  <input
                    type={showConfirm ? "text" : "password"}
                    value={values.confirmPassword}
                    onChange={(e) =>
                      setField("confirmPassword", e.target.value)
                    }
                    onBlur={() => touch("confirmPassword")}
                    className={classOf("confirmPassword")}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    aria-label="Show or hide confirm password"
                  >
                    {showConfirm ? "🙈" : "👁️"}
                  </button>
                </div>
              </FormField>
            </div>

            {values.password !== "" && (
              <StrengthMeter password={values.password} />
            )}

            <FormField label="" error={errorOf("terms")}>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={values.terms}
                  onChange={(e) => {
                    setField("terms", e.target.checked);
                    touch("terms");
                  }}
                  onBlur={() => touch("terms")}
                />
                I accept the transport rules
              </label>
            </FormField>

            {visibleCount > 0 && (
              <p className="mb-3 text-sm font-medium text-red-600">
                {visibleCount} fields need attention
              </p>
            )}

            <button type="submit" disabled={errorCount > 0} className={applyClass}>
              Apply
            </button>
          </form>
        )}
      </div>
    </div>
  );
}