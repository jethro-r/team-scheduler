"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function PeoplePage() {
  const [people, setPeople] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch people from API on mount
  useEffect(() => {
    async function fetchPeople() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/people");
        if (!res.ok) throw new Error(`Failed to load people: ${res.status}`);
        const data = await res.json();
        setPeople(data);
      } catch (err) {
        setError(err.message);
        setPeople([]);
      }
      setLoading(false);
    }

    fetchPeople();
  }, []);

  return (
    <div className="relative min-h-[32rem]">
      <h2 className="text-3xl font-bold mb-6 text-blue-900">People</h2>

      {loading && <p>Loading people...</p>}
      {error && <p className="text-red-600">Error: {error}</p>}
      {!loading && people.length === 0 && <p>No people yet.</p>}

      <div className="grid grid-cols-5 gap-4">
        {people.map(({ id, name, email, role }) => (
          <Link
            key={id}
            href={`/people/${id}`}
            className="block p-4 border border-blue-300 rounded shadow-sm hover:shadow-md transition bg-white text-blue-900"
          >
            <h3 className="text-lg font-semibold truncate">{name || "No Name"}</h3>
            <p className="text-sm text-gray-600 truncate">{role || "No role set"}</p>
            <p className="text-xs text-gray-500 truncate">{email || "No email"}</p>
          </Link>
        ))}
      </div>

      {/* Add button fixed bottom-left */}
      <Link
        href="/people/new"
        className="absolute bottom-4 left-4 bg-blue-900 text-white px-5 py-2 rounded shadow-lg hover:bg-blue-700 transition flex items-center justify-center"
        aria-label="Add new person"
        title="Add new person"
      >
        + Add Person
      </Link>
    </div>
  );
}
