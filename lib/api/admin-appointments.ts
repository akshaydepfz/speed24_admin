import "server-only";

import { adminApiGet } from "@/lib/api/admin-fetch";

export type ApiAdminAppointmentListItem = {
  id: string;
  bookingId: string;
  displayId: string;
  status: string;
  consultType: string;
  appointmentDate: string;
  appointmentTimeLabel: string;
  slotStartTime: string;
  doctorId: string;
  doctorName: string;
  doctorSpecialty?: string;
  patientFullName: string;
  patientMobile: string;
  consultationFeeInr: number;
  customerUserId: string;
  createdAt: string;
};

export type ApiAdminAppointmentCounts = {
  all: number;
  pending: number;
  confirmed: number;
  checkedIn: number;
  inProgress: number;
  completed: number;
  cancelled: number;
  noShow: number;
  awaitingCheckIn: number;
  cancelledRecent: number;
  noShowToday: number;
};

export type ApiAdminTodayScheduleItem = {
  id: string;
  appointmentTimeLabel: string;
  patientFullName: string;
  doctorName: string;
  consultType: string;
  status: string;
};

export type ApiAdminAppointmentsList = {
  appointments: ApiAdminAppointmentListItem[];
  counts: ApiAdminAppointmentCounts;
  todaySchedule: ApiAdminTodayScheduleItem[];
  pagination: { page: number; limit: number; total: number };
};

export type ApiAdminTimelineStep = {
  id: string;
  title: string;
  time: string;
  complete: boolean;
};

export type ApiAdminAppointmentDetail = {
  id: string;
  bookingId: string;
  status: string;
  consultType: string;
  appointmentDate: string;
  appointmentTimeLabel: string;
  slotStartTime: string;
  doctorId: string;
  doctorName: string;
  doctorSpecialty?: string;
  doctorProfilePhotoUrl?: string;
  clinicName: string;
  clinicAddress: string;
  patientFullName: string;
  patientDateOfBirth: string;
  patientGender: string;
  patientMobile: string;
  patientEmail?: string;
  patientNotes?: string;
  consultationFeeInr: number;
  medicalDocumentUrls?: string[];
  prescriptionDocumentUrls?: string[];
  cancellationReason?: string;
  doctorCompletionNotes?: string;
  customerUserId: string;
  createdAt: string;
  timeline: ApiAdminTimelineStep[];
};

export async function fetchAdminAppointments(params: {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
}) {
  return adminApiGet<ApiAdminAppointmentsList>("/api/v1/admin/appointments", {
    page: params.page ?? 1,
    limit: params.limit ?? 20,
    search: params.search,
    status: params.status === "all" ? undefined : params.status,
  });
}

export async function fetchAdminAppointment(appointmentId: string) {
  return adminApiGet<{ appointment: ApiAdminAppointmentDetail }>(
    `/api/v1/admin/appointments/${encodeURIComponent(appointmentId.trim())}`,
  );
}