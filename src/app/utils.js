export const SLOT_HEIGHT = 24;
export const SLOTS_PER_HOUR = 4;
export const START_HOUR = 6;
export const END_HOUR = 22;

export const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const uid = (prefix = "id") => `${prefix}_${Math.random().toString(36).slice(2, 9)}`;

export function generateTimeSlots() {
  const slots = [];
  for (let h = START_HOUR; h < END_HOUR; h++) {
    for (let m = 0; m < 60; m += 15) {
      slots.push(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`);
    }
  }
  return slots;
}

export const timeSlots = generateTimeSlots();

export function timeToIndex(time) {
  const [h, m] = time.split(":").map(Number);
  return (h - START_HOUR) * SLOTS_PER_HOUR + m / 15;
}

export function indexToTime(index) {
  const h = Math.floor(index / SLOTS_PER_HOUR) + START_HOUR;
  const m = (index % SLOTS_PER_HOUR) * 15;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

export function isOverlap(aStart, aEnd, bStart, bEnd) {
  return aStart < bEnd && bStart < aEnd;
}
