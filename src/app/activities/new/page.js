"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const activityTypes = [
  "Work",
  "Meeting",
  "Break",
  "Training",
  "Other",
];

export default function NewActivityPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    description: "",
    type: "",
    location: "",
    duration: "",
    recurrence: "None",
  });
  const [errors, setErrors] = useState({});

  function validate() {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (form.duration && (isNaN(form.duration) || form.duration <= 0)) {
      errs.duration = "Duration must be a positive number";
    }
    return errs;
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setErrors({});

    const res = await fetch("/api/activities", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      router.push("/activities");
    } else {
      alert("Failed to create activity");
    }
  }

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h2 className="text-2xl font-semibold mb-4">New Activity</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-semibold mb-1" htmlFor="name">Activity Name *</label>
          <input
            id="name"
            className={`border p-2 w-full rounded ${errors.name ? "border-red-500" : ""}`}
            name="name"
            placeholder="Activity name"
            value={form.name}
            onChange={handleChange}
            required
          />
          {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name}</p>}
        </div>

        <div>
          <label className="block font-semibold mb-1" htmlFor="description">Description</label>
          <textarea
            id="description"
            className="border p-2 w-full rounded"
            name="description"
            placeholder="Brief description"
            value={form.description}
            onChange={handleChange}
            rows={3}
          />
        </div>

        <div>
          <label className="block font-semibold mb-1" htmlFor="type">Type</label>
          <select
            id="type"
            name="type"
            className="border p-2 w-full rounded"
            value={form.type}
            onChange={handleChange}
          >
            <option value="">Select type</option>
            {activityTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block font-semibold mb-1" htmlFor="location">Location</label>
          <input
            id="location"
            className="border p-2 w-full rounded"
            name="location"
            placeholder="Where the activity happens"
            value={form.location}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="block font-semibold mb-1" htmlFor="duration">Duration (minutes)</label>
          <input
            id="duration"
            type="number"
            min="1"
            className={`border p-2 w-full rounded ${errors.duration ? "border-red-500" : ""}`}
            name="duration"
            placeholder="Expected duration in minutes"
            value={form.duration}
            onChange={handleChange}
          />
          {errors.duration && <p className="text-red-600 text-sm mt-1">{errors.duration}</p>}
        </div>

        <div>
          <label className="block font-semibold mb-1" htmlFor="recurrence">Recurrence</label>
          <select
            id="recurrence"
            name="recurrence"
            className="border p-2 w-full rounded"
            value={form.recurrence}
            onChange={handleChange}
          >
            <option>None</option>
            <option>Daily</option>
            <option>Weekly</option>
            <option>Monthly</option>
          </select>
        </div>

        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Create Activity
        </button>
      </form>
    </div>
  );
}
