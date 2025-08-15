"use client";

import React, { useState, useEffect } from "react";
import {
  END_HOUR,
  START_HOUR,
  SLOTS_PER_HOUR,
  SLOT_HEIGHT,
  daysOfWeek,
  timeSlots,
  timeToIndex,
  isOverlap,
} from "../utils";

export function Scheduler() {
  const [people, setPeople] = useState([]);
  const [activities, setActivities] = useState([]);
  const [schedules, setSchedules] = useState([]); // schedule items link person + activity + time + priority

  const [filterPersonId, setFilterPersonId] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const [activitiesRes, peopleRes, schedulesRes] = await Promise.all([
        fetch("/api/activities"),
        fetch("/api/people"),
        fetch("/api/schedules"),
      ]);

      if (!activitiesRes.ok || !peopleRes.ok || !schedulesRes.ok) {
        alert("Failed to load schedule data");
        return;
      }

      setActivities(await activitiesRes.json());
      setPeople(await peopleRes.json());
      setSchedules(await schedulesRes.json());
    }
    fetchData();
  }, []);

  // Helper to get person name by id
  function getPersonName(id) {
    return people.find((p) => p.id === id)?.name || "Unknown";
  }

  // Helper to get activity by id
  function getActivityById(id) {
    return activities.find((a) => a.id === id) || null;
  }

  function getEventsForDay(day) {
    // Filter schedules for this day
    let events = schedules
      .filter((s) => s.day === day)
      .map((s) => {
        const act = getActivityById(s.activityId);
        return {
          ...s,
          name: act?.name || "Unknown Activity",
          description: act?.description || "",
          type: act?.type || "",
          location: act?.location || "",
          duration: act?.duration || "",
          recurrence: act?.recurrence || "None",
        };
      });

    if (filterPersonId) {
      events = events.filter((ev) => ev.personId === filterPersonId);
      // Remove lower-priority overlapping events
      events.sort((a, b) => b.priority - a.priority);
      let filtered = [];
      for (const ev of events) {
        const overlaps = filtered.some((f) =>
          isOverlap(
            timeToIndex(f.start),
            timeToIndex(f.end),
            timeToIndex(ev.start),
            timeToIndex(ev.end)
          )
        );
        if (!overlaps) filtered.push(ev);
      }
      events = filtered;
    } else {
      // Multiple persons: group overlapping events for columns
      events.sort((a, b) => timeToIndex(a.start) - timeToIndex(b.start));
      let groups = [];
      events.forEach((ev) => {
        let placed = false;
        for (const group of groups) {
          if (
            !group.some((gEv) =>
              isOverlap(
                timeToIndex(gEv.start),
                timeToIndex(gEv.end),
                timeToIndex(ev.start),
                timeToIndex(ev.end)
              )
            )
          ) {
            group.push(ev);
            placed = true;
            break;
          }
        }
        if (!placed) groups.push([ev]);
      });
      events = groups.flatMap((group, idx) =>
        group.map((ev, i) => ({
          ...ev,
          groupSize: group.length,
          posIndex: i,
        }))
      );
    }

    return events;
  }

  function getEventStyle(ev, groupSize = 1, posIndex = 0) {
    const startIdx = timeToIndex(ev.start);
    const endIdx = timeToIndex(ev.end);
    const top = startIdx * SLOT_HEIGHT;
    const height = (endIdx - startIdx) * SLOT_HEIGHT - 2;
    const widthPercent = 100 / groupSize;
    const leftPercent = posIndex * widthPercent;
    return {
      top,
      height,
      width: `calc(${widthPercent}% - 4px)`,
      left: `calc(${leftPercent}% + 2px)`,
      zIndex: ev.priority * 10,
    };
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-center mb-4">Activity Calendar</h1>

      {/* Filter by person */}
      <div className="flex gap-2 mb-4 justify-center">
        <select
          value={filterPersonId || ""}
          onChange={(e) => setFilterPersonId(e.target.value || null)}
          className="border p-1 rounded"
        >
          <option value="">All Activities</option>
          {people.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

      <div className="flex border-t border-b border-gray-300 h-auto overflow-y-scroll relative">
        {/* Time column */}
        <div className="w-20 border-r border-gray-300 bg-gray-50 sticky left-0 z-10">
          <div className="h-8 border-b border-gray-300 bg-gray-100 text-center font-semibold sticky top-0">
            Time
          </div>
          {timeSlots.map((t) => (
            <div
              key={t}
              className="border-b border-gray-200 text-xs text-right pr-1"
              style={{ height: SLOT_HEIGHT }}
            >
              {t}
            </div>
          ))}
        </div>

        {/* Days */}
        {daysOfWeek.map((dayName, dayIdx) => {
          const dayEvents = getEventsForDay(dayIdx);
          return (
            <div
              key={dayIdx}
              className="flex-1 border-r border-gray-300 relative"
              style={{ minWidth: 140 }}
            >
              <div className="h-8 border-b border-gray-300 bg-gray-100 text-center font-semibold sticky top-0">
                {dayName}
              </div>
              <div
                style={{
                  height: (END_HOUR - START_HOUR) * SLOTS_PER_HOUR * SLOT_HEIGHT,
                }}
                className="relative"
              >
                {dayEvents.map((ev) => (
                  <div
                    key={ev.id}
                    className="absolute rounded px-1 text-xs cursor-pointer border border-gray-400 bg-gray-200 hover:bg-gray-300 select-none"
                    style={getEventStyle(ev, ev.groupSize || 1, ev.posIndex || 0)}
                    title={`Activity: ${ev.name}\nType: ${ev.type}\nLocation: ${ev.location}\nTime: ${ev.start} - ${ev.end}\nPerson: ${getPersonName(ev.personId)}\nPriority: ${ev.priority}\nRecurrence: ${ev.recurrence}`}
                  >
                    <div className="truncate font-semibold">{ev.name}</div>
                    <div className="truncate italic text-[9px]">{ev.type}</div>
                    <div className="truncate text-[9px]">{ev.location}</div>
                    {filterPersonId == null && (
                      <div className="truncate text-[9px] font-semibold mt-1">
                        {getPersonName(ev.personId)}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
