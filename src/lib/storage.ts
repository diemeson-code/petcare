export type AppointmentStatus =
  | "pending"
  | "confirmed"
  | "cancelled"
  | "completed";

export interface Appointment {
  id: string;
  tutorName: string;
  petName: string;
  petType: string;
  service: string;
  date: string;
  time: string;
  phone: string;
  notes: string;
  status: AppointmentStatus;
  createdAt: string;
}

const APPOINTMENTS_KEY = "petcare-appointments";
const LAST_APPOINTMENT_KEY = "petcare-last-appointment";

const APPOINTMENTS_CHANGED_EVENT = "petcare:appointments-changed";

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

export function getAppointments(): Appointment[] {
  if (!isBrowser()) {
    return [];
  }

  try {
    const stored = window.localStorage.getItem(APPOINTMENTS_KEY);

    if (!stored) {
      return [];
    }

    const parsed: unknown = JSON.parse(stored);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter(
      (item): item is Appointment =>
        typeof item === "object" &&
        item !== null &&
        typeof item.id === "string" &&
        typeof item.tutorName === "string" &&
        typeof item.petName === "string" &&
        typeof item.service === "string" &&
        typeof item.date === "string" &&
        typeof item.time === "string" &&
        typeof item.phone === "string" &&
        typeof item.status === "string" &&
        ["pending", "confirmed", "cancelled", "completed"].includes(
          item.status
        )
    );
  } catch {
    return [];
  }
}

export function saveAppointments(
  appointments: Appointment[]
): void {
  if (!isBrowser()) {
    return;
  }

  window.localStorage.setItem(
    APPOINTMENTS_KEY,
    JSON.stringify(appointments)
  );

  window.dispatchEvent(new Event(APPOINTMENTS_CHANGED_EVENT));
}

export function addAppointment(
  appointment: Appointment
): void {
  const appointments = getAppointments();

  saveAppointments([...appointments, appointment]);

  if (isBrowser()) {
    window.localStorage.setItem(
      LAST_APPOINTMENT_KEY,
      appointment.id
    );
  }
}

export function updateAppointmentStatus(
  id: string,
  status: AppointmentStatus
): void {
  const appointments = getAppointments();

  const updatedAppointments = appointments.map((appointment) =>
    appointment.id === id
      ? { ...appointment, status }
      : appointment
  );

  saveAppointments(updatedAppointments);
}

export function removeAppointment(id: string): void {
  const appointments = getAppointments();

  const updatedAppointments = appointments.filter(
    (appointment) => appointment.id !== id
  );

  saveAppointments(updatedAppointments);
}

export function getLastAppointment(): Appointment | null {
  if (!isBrowser()) {
    return null;
  }

  const lastId = window.localStorage.getItem(LAST_APPOINTMENT_KEY);

  if (!lastId) {
    return null;
  }

  return (
    getAppointments().find((appointment) => appointment.id === lastId) ??
    null
  );
}

export function subscribeToAppointments(
  callback: () => void
): () => void {
  if (!isBrowser()) {
    return () => {};
  }

  window.addEventListener(APPOINTMENTS_CHANGED_EVENT, callback);
  window.addEventListener("storage", callback);

  return () => {
    window.removeEventListener(APPOINTMENTS_CHANGED_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function getAppointmentsSnapshot(): string {
  if (!isBrowser()) {
    return "[]";
  }

  return window.localStorage.getItem(APPOINTMENTS_KEY) ?? "[]";
}