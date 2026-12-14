"use client";

import { useState } from "react";
import { events } from "../data";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [eventTitle, setEventTitle] = useState("");

  const [nameError, setNameError] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [eventError, setEventError] = useState(false);

  const [successMessage, setSuccessMessage] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const nameEmpty = name.trim() === "";
    const emailEmpty = email.trim() === "";
    const eventEmpty = eventTitle === "";

    setNameError(nameEmpty);
    setEmailError(emailEmpty);
    setEventError(eventEmpty);

    if (nameEmpty || emailEmpty || eventEmpty) {
      setSuccessMessage("");
      return;
    }

    setSuccessMessage(`Thank you, ${name}! You are registered for ${eventTitle}.`);
    setName("");
    setEmail("");
    setEventTitle("");
  }

  return (
    <div className="mx-auto max-w-lg rounded-2xl bg-white p-8 text-gray-900 shadow-lg">
      <h1 className="mb-6 text-2xl font-bold text-slate-800">
        Register for an event
      </h1>

      {successMessage !== "" && (
        <div className="mb-6 rounded-lg bg-green-50 p-4 text-green-800">
          {successMessage}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={
              nameError
                ? "w-full rounded-lg border border-red-500 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                : "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
            }
          />
          {nameError && (
            <p className="mt-1 text-sm text-red-600">Name is required</p>
          )}
        </div>

        <div className="mb-4">
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={
              emailError
                ? "w-full rounded-lg border border-red-500 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                : "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
            }
          />
          {emailError && (
            <p className="mt-1 text-sm text-red-600">Email is required</p>
          )}
        </div>

        <div className="mb-6">
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Event
          </label>
          <select
            value={eventTitle}
            onChange={(e) => setEventTitle(e.target.value)}
            className={
              eventError
                ? "w-full rounded-lg border border-red-500 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                : "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
            }
          >
            <option value="">Select an event</option>
            {events.map((event) => (
              <option key={event.id} value={event.title}>
                {event.title}
              </option>
            ))}
          </select>
          {eventError && (
            <p className="mt-1 text-sm text-red-600">Please select an event</p>
          )}
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Register
        </button>
      </form>
    </div>
  );
}