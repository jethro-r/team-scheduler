"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function ActivitiesListPage() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchActivities() {
      setLoading(true);
      const res = await fetch("/api/activities");
      if (res.ok) {
        const data = await res.json();
        setActivities(data);
      } else {
        alert("Failed to load activities");
      }
      setLoading(false);
    }
    fetchActivities();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold text-blue-900">Activities</h2>
        <Link
          href="/activities/new"
          className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
        >
          + New Activity
        </Link>
      </div>

      {activities.length === 0 ? (
        <p className="text-gray-500">No activities found.</p>
      ) : (
        <ul className="space-y-2">
          {activities.map((act) => (
            <li
              key={act.id}
              className="border p-3 rounded flex justify-between items-center"
            >
              <div>
                <Link
                  href={`/activities/${act.id}`}
                  className="text-lg text-blue-700 hover:underline"
                >
                  {act.name}
                </Link>
                {act.description && (
                  <p className="text-sm text-gray-600">{act.description}</p>
                )}
                <div className="text-xs text-gray-500 mt-1 space-x-3">
                  {act.type && <span>Type: {act.type}</span>}
                  {act.location && <span>Location: {act.location}</span>}
                  {act.duration && <span>Duration: {act.duration} min</span>}
                </div>
              </div>
              <Link
                href={`/activities/${act.id}/edit`}
                className="text-sm bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
              >
                Edit
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
