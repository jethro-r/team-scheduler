"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function PersonPage({ params }) {
  const { id } = params;
  const router = useRouter();

  const [person, setPerson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  // Load person data from API on mount
  useEffect(() => {
    async function fetchPerson() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`/api/people/${id}`);
        if (!res.ok) {
          throw new Error(`Failed to load person: ${res.status}`);
        }
        const data = await res.json();
        setPerson(data);
      } catch (err) {
        setError(err.message);
        setPerson(null);
      }
      setLoading(false);
    }
    fetchPerson();
  }, [id]);

  // Handle form input changes
  function handleChange(e) {
    const { name, value } = e.target;
    setPerson((p) => ({ ...p, [name]: value }));
  }

  // Save person updates via API
  async function savePerson(updatedPerson) {
    setSaving(true);
    setError(null);
    try {
      const res = await fetch(`/api/people/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedPerson),
      });
      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || "Failed to save person");
      }
      alert("Saved!");
    } catch (err) {
      setError(err.message);
    }
    setSaving(false);
  }

  if (loading) return <div>Loading...</div>;
  if (error) return (
    <div>
      <p className="text-red-600">Error: {error}</p>
      <Link href="/people" className="text-blue-900 hover:underline">
        Back to People
      </Link>
    </div>
  );
  if (!person) return (
    <div>
      <p className="text-red-600">Person not found.</p>
      <Link href="/people" className="text-blue-900 hover:underline">
        Back to People
      </Link>
    </div>
  );

  return (
    <div className="max-w-lg mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-blue-900">Edit Person</h2>

      <form
        onSubmit={async (e) => {
          e.preventDefault();
          if (!person.name.trim()) {
            alert("Name is required");
            return;
          }
          await savePerson(person);
        }}
        className="space-y-4"
      >
        <div>
          <label htmlFor="name" className="block font-semibold text-blue-900">
            Name
          </label>
          <input
            type="text"
            name="name"
            id="name"
            value={person.name}
            onChange={handleChange}
            className="mt-1 block w-full border rounded px-3 py-2"
            required
            disabled={saving}
          />
        </div>

        <div>
          <label htmlFor="email" className="block font-semibold text-blue-900">
            Email
          </label>
          <input
            type="email"
            name="email"
            id="email"
            value={person.email}
            onChange={handleChange}
            className="mt-1 block w-full border rounded px-3 py-2"
            disabled={saving}
          />
        </div>

        <div>
          <label htmlFor="role" className="block font-semibold text-blue-900">
            Role
          </label>
          <input
            type="text"
            name="role"
            id="role"
            value={person.role}
            onChange={handleChange}
            className="mt-1 block w-full border rounded px-3 py-2"
            disabled={saving}
          />
        </div>

        <div>
          <label htmlFor="notes" className="block font-semibold text-blue-900">
            Notes
          </label>
          <textarea
            name="notes"
            id="notes"
            value={person.notes}
            onChange={handleChange}
            rows={4}
            className="mt-1 block w-full border rounded px-3 py-2"
            disabled={saving}
          />
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            className="bg-blue-900 text-white px-5 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
            disabled={saving}
          >
            {saving ? "Saving..." : "Save"}
          </button>
          <Link
            href="/people"
            className="px-5 py-2 border border-blue-900 rounded text-blue-900 hover:bg-blue-100"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
