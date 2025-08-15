"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";

export default function EditActivityPage() {
  const router = useRouter();
  const { id } = useParams();
  const [form, setForm] = useState(null);

  useEffect(() => {
    async function fetchActivity() {
      const res = await fetch(`/api/activities/${id}`);
      if (res.ok) {
        setForm(await res.json());
      } else {
        alert("Failed to load activity");
        router.push("/activities");
      }
    }
    fetchActivity();
  }, [id, router]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const res = await fetch(`/api/activities/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        router.push(`/activities/${id}`);
      } else {
        alert("Failed to update activity");
      }
    } catch {
      alert("Error updating activity");
    }
  }

  if (!form) return <p>Loading...</p>;

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h2 className="text-2xl font-semibold mb-6">Edit Activity</h2>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="name" className="block font-medium mb-1">
            Activity Name <span className="text-red-600">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={form.name || ""}
            onChange={handleChange}
            required
            className="border p-2 w-full rounded"
          />
        </div>

        <div>
          <label htmlFor="description" className="block font-medium mb-1">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            value={form.description || ""}
            onChange={handleChange}
            rows={4}
            className="border p-2 w-full rounded resize-y"
          />
        </div>

        <div>
          <label htmlFor="type" className="block font-medium mb-1">
            Type (e.g. Meeting, Coding)
          </label>
          <input
            type="text"
            id="type"
            name="type"
            value={form.type || ""}
            onChange={handleChange}
            className="border p-2 w-full rounded"
            placeholder="Type of activity"
          />
        </div>

        <div>
          <label htmlFor="location" className="block font-medium mb-1">
            Location
          </label>
          <input
            type="text"
            id="location"
            name="location"
            value={form.location || ""}
            onChange={handleChange}
            className="border p-2 w-full rounded"
            placeholder="Where this activity takes place"
          />
        </div>

        <div>
          <label htmlFor="duration" className="block font-medium mb-1">
            Duration (minutes)
          </label>
          <input
            type="number"
            id="duration"
            name="duration"
            value={form.duration || ""}
            onChange={handleChange}
            min={1}
            className="border p-2 w-full rounded"
            placeholder="e.g. 30"
          />
        </div>

        <div>
          <label htmlFor="day" className="block font-medium mb-1">
            Day (1 = Monday)
          </label>
          <input
            type="number"
            id="day"
            name="day"
            value={form.day || ""}
            onChange={handleChange}
            min={1}
            max={7}
            className="border p-2 w-full rounded"
            placeholder="1-7"
          />
        </div>

        <div>
          <label htmlFor="start" className="block font-medium mb-1">
            Start Time (HH:mm)
          </label>
          <input
            type="time"
            id="start"
            name="start"
            value={form.start || ""}
            onChange={handleChange}
            className="border p-2 w-full rounded"
          />
        </div>

        <div>
          <label htmlFor="end" className="block font-medium mb-1">
            End Time (HH:mm)
          </label>
          <input
            type="time"
            id="end"
            name="end"
            value={form.end || ""}
            onChange={handleChange}
            className="border p-2 w-full rounded"
          />
        </div>

        <div>
          <label htmlFor="recurrence" className="block font-medium mb-1">
            Recurrence
          </label>
          <select
            id="recurrence"
            name="recurrence"
            value={form.recurrence || "None"}
            onChange={handleChange}
            className="border p-2 w-full rounded"
          >
            <option value="None">None</option>
            <option value="Daily">Daily</option>
            <option value="Weekly">Weekly</option>
            <option value="Monthly">Monthly</option>
          </select>
        </div>

        <button
          type="submit"
          className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
}
