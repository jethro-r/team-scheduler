"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

export default function ActivityDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const [activity, setActivity] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchActivity() {
      setLoading(true);
      try {
        const res = await fetch(`/api/activities/${id}`);
        if (res.ok) {
          const data = await res.json();
          setActivity(data);
        } else {
          alert("Failed to load activity");
          router.push("/activities");
        }
      } catch {
        alert("Error loading activity");
        router.push("/activities");
      }
      setLoading(false);
    }
    fetchActivity();
  }, [id, router]);

  if (loading) return <p>Loading activity details...</p>;
  if (!activity) return <p className="text-red-600">Activity not found.</p>;

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h2 className="text-3xl font-semibold text-blue-900">{activity.name}</h2>

      {activity.description && (
        <p className="mt-4 text-gray-700 whitespace-pre-line">{activity.description}</p>
      )}

      <div className="mt-4 space-y-2 text-gray-600">
        {activity.type && (
          <p>
            <strong>Type:</strong> {activity.type}
          </p>
        )}
        {activity.location && (
          <p>
            <strong>Location:</strong> {activity.location}
          </p>
        )}
        {activity.duration && (
          <p>
            <strong>Duration:</strong> {activity.duration} minute{activity.duration !== 1 ? "s" : ""}
          </p>
        )}
        {(activity.day !== undefined && activity.day !== null) && (
          <p>
            <strong>Day:</strong> {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"][activity.day - 1] || `Day ${activity.day}`}
          </p>
        )}
        {(activity.start && activity.end) && (
          <p>
            <strong>Time:</strong> {activity.start} – {activity.end}
          </p>
        )}
        {activity.recurrence && activity.recurrence !== "None" && (
          <p>
            <strong>Recurrence:</strong> {activity.recurrence}
          </p>
        )}
      </div>

      <div className="mt-6 flex gap-4">
        <Link
          href={`/activities/${activity.id}/edit`}
          className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
        >
          Edit Activity
        </Link>
        <Link
          href="/activities"
          className="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400"
        >
          Back to List
        </Link>
      </div>
    </div>
  );
}
