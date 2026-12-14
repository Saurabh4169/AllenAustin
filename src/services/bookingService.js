const STORAGE_KEY = 'allen_austin_bookings';

function readStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeStorage(bookings) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  } catch {
    // Ignore storage quota errors
  }
}

export function getBookings() {
  return readStorage();
}

export function createBooking(payload) {
  const bookings = readStorage();
  const id = `AA-${Math.floor(100000 + Math.random() * 900000)}`;
  const newBooking = {
    id,
    service: payload.service,
    date: payload.date,
    time: payload.time,
    timeZone: payload.timeZone,
    name: payload.name,
    company: payload.company,
    email: payload.email,
    phone: payload.phone,
    note: payload.note || '',
    status: 'Requested',
    createdAt: new Date().toISOString(),
  };
  writeStorage([newBooking, ...bookings]);
  return newBooking;
}

export function rescheduleBooking(id, date, time) {
  const bookings = readStorage().map((b) =>
    b.id === id ? { ...b, date, time, status: 'Requested' } : b
  );
  writeStorage(bookings);
  return bookings.find((b) => b.id === id);
}

export function cancelBooking(id) {
  const bookings = readStorage().map((b) =>
    b.id === id ? { ...b, status: 'Cancelled' } : b
  );
  writeStorage(bookings);
  return bookings.find((b) => b.id === id);
}
