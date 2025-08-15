"use client";

import React, { useState } from "react";

export function ManageList({ title, items, onChange, itemKey, itemNameKey }) {
  const [newName, setNewName] = useState("");

  function addItem() {
    if (!newName.trim()) return;
    const exists = items.some(
      (i) => String(i[itemNameKey]).toLowerCase() === newName.toLowerCase()
    );
    if (exists) {
      alert(`${title.slice(0, -1)} named "${newName}" already exists.`);
      return;
    }
    onChange([...items, { [itemKey]: crypto.randomUUID(), [itemNameKey]: newName.trim() }]);
    setNewName("");
  }

  function updateItem(id, newNameValue) {
    onChange(
      items.map((i) =>
        i[itemKey] === id ? { ...i, [itemNameKey]: newNameValue } : i
      )
    );
  }

  function deleteItem(id) {
    if (confirm(`Delete this ${title.slice(0, -1)}?`)) {
      onChange(items.filter((i) => i[itemKey] !== id));
    }
  }

  return (
    <div className="w-72 bg-gray-50 p-3 rounded shadow">
      <h3 className="font-semibold mb-2">{title}</h3>
      <ul className="max-h-48 overflow-y-auto mb-2 border border-gray-200 rounded">
        {items.map((item) => (
          <li
            key={String(item[itemKey])}
            className="flex items-center gap-2 px-2 py-1 hover:bg-gray-100 rounded"
          >
            <input
              type="text"
              value={String(item[itemNameKey])}
              onChange={(e) => updateItem(String(item[itemKey]), e.target.value)}
              className="flex-grow border border-gray-300 rounded px-1 py-0.5"
            />
            <button
              onClick={() => deleteItem(String(item[itemKey]))}
              className="text-red-600 font-bold px-1"
              title={`Delete ${title.slice(0, -1)}`}
              type="button"
            >
              ×
            </button>
          </li>
        ))}
      </ul>
      <div className="flex gap-2">
        <input
          type="text"
          placeholder={`Add new ${title.slice(0, -1)}`}
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          className="flex-grow border border-gray-300 rounded px-2 py-1"
          onKeyDown={(e) => e.key === "Enter" && addItem()}
        />
        <button
          onClick={addItem}
          className="bg-blue-600 text-white px-3 py-1 rounded"
          title={`Add new ${title.slice(0, -1)}`}
          type="button"
        >
          +
        </button>
      </div>
    </div>
  );
}
