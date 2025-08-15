"use client";

import React, { useState } from "react";
import { daysOfWeek, timeSlots } from "../utils";

export function EventEditor({ ev, people, activities, onClose, onSave, onDelete }) {
  const [personId, setPersonId] = useState(ev.personId);
  const [activityId, setActivityId] = useState(ev.activityId);
  const [priority, setPriority] = useState(ev.priority);
  const [day, setDay] = useState(ev.day);
  const [start, setStart] = useState(ev.start);
  const [end, setEnd] = useState(ev.end);

  const startIdx = timeSlots.indexOf(start);
  const endIdx = timeSlots.indexOf(end);
  const invalidTime = endIdx <= startIdx;

  function handleSubmit(e) {
    e.preventDefault();
    if (invalidTime) return alert("End time must be after start time");
    onSave({
      ...ev,
      personId,
      activityId,
      priority: Number(priority),
      day: Number(day),
      start,
      end,
    });
  }

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50"
      onClick={onClose}
    >
      <form
        className="bg-white p-4 rounded shadow-lg w-96"
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit}
      >
        <h2 className="text-lg font-bold mb-4">{ev.isNew ? "New Event" : "Edit Event"}</h2>

        <label className="block mb-2">
          Person:
          <select
            className="w-full border rounded px-2 py-1"
            value={personId}
            onChange={(e) => setPersonId(e.target.value)}
            required
          >
            {people.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </label>

        <label className="block mb-2">
          Activity:
          <select
            className="w-full border rounded px-2 py-1"
            value={activityId}
            onChange={(e) => setActivityId(e.target.value)}
            required
          >
            {activities.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name}
              </option>
            ))}
          </select>
        </label>

        <label className="block mb-2">
          Priority:
          <select
            className="w-full border rounded px-2 py-1"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value={3}>High</option>
            <option value={2}>Medium</option>
            <option value={1}>Low</option>
          </select>
        </label>

        <label className="block mb-2">
          Day:
          <select
            className="w-full border rounded px-2 py-1"
            value={day}
            onChange={(e) => setDay(e.target.value)}
          >
            {daysOfWeek.map((d, i) => (
              <option key={i} value={i}>
                {d}
              </option>
            ))}
          </select>
        </label>

        <label className="block mb-2">
          Start Time:
          <select
            className="w-full border rounded px-2 py-1"
            value={start}
            onChange={(e) => setStart(e.target.value)}
          >
            {timeSlots.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>

        <label className="block mb-2">
          End Time:
          <select
            className="w-full border rounded px-2 py-1"
            value={end}
            onChange={(e) => setEnd(e.target.value)}
          >
            {timeSlots.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          {invalidTime && (
            <p className="text-red-600 text-xs mt-1">End time must be after start time.</p>
          )}
        </label>

        <div className="flex justify-between mt-4">
          <button
            type="button"
            className="bg-gray-300 px-3 py-1 rounded"
            onClick={onClose}
          >
            Cancel
          </button>
          {!ev.isNew && (
            <button
              type="button"
              className="bg-red-600 text-white px-3 py-1 rounded"
              onClick={() => {
                if (confirm("Delete this event?")) onDelete(ev.id);
              }}
            >
              Delete
            </button>
          )}
          <button
            type="submit"
            disabled={invalidTime}
            className="bg-blue-600 text-white px-3 py-1 rounded"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
}
