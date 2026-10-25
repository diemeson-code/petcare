"use client";

import { useCallback, useSyncExternalStore } from "react";

import {
  addAppointment,
  getAppointmentsSnapshot,
  removeAppointment,
  saveAppointments,
  subscribeToAppointments,
  updateAppointmentStatus,
  type Appointment,
  type AppointmentStatus,
} from "../lib/storage";

export type {
  Appointment,
  AppointmentStatus,
} from "../lib/storage";

export function useAppointments() {
  const snapshot = useSyncExternalStore(
    subscribeToAppointments,
    getAppointmentsSnapshot,
    () => "[]"
  );

  const appointments: Appointment[] = (() => {
    try {
      const parsed: unknown = JSON.parse(snapshot);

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
          typeof item.status === "string" &&
          ["pending", "confirmed", "cancelled", "completed"].includes(
            item.status
          )
      );
    } catch {
      return [];
    }
  })();

  const createAppointment = useCallback(
    (appointment: Appointment) => {
      addAppointment(appointment);
    },
    []
  );

  const changeStatus = useCallback(
    (id: string, status: AppointmentStatus) => {
      updateAppointmentStatus(id, status);
    },
    []
  );

  const deleteAppointment = useCallback((id: string) => {
    removeAppointment(id);
  }, []);

  const clearAppointments = useCallback(() => {
    saveAppointments([]);
  }, []);

  const totalAppointments = appointments.length;

  const pendingAppointments = appointments.filter(
    (appointment) => appointment.status === "pending"
  ).length;

  const confirmedAppointments = appointments.filter(
    (appointment) => appointment.status === "confirmed"
  ).length;

  const cancelledAppointments = appointments.filter(
    (appointment) => appointment.status === "cancelled"
  ).length;

  const completedAppointments = appointments.filter(
    (appointment) => appointment.status === "completed"
  ).length;

  return {
    appointments,
    createAppointment,
    changeStatus,
    deleteAppointment,
    clearAppointments,

    totalAppointments,
    pendingAppointments,
    confirmedAppointments,
    cancelledAppointments,
    completedAppointments,
  };
}