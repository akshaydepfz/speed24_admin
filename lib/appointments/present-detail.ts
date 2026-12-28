import type { ApiAdminAppointmentDetail } from "@/lib/api/admin-appointments";
import { presentAppointmentRow } from "@/lib/appointments/present";
import type { AppointmentRow } from "@/lib/appointments/types";

export type AppointmentDetailView = AppointmentRow & {
  bookingId: string;
  displayId: string;
  patientEmail: string;
  patientDob: string;
  patientGender: string;
  patientNotes: string;
  clinicName: string;
  clinicAddress: string;
  cancellationReason: string;
  doctorNotes: string;
  medicalDocuments: { label: string; url: string }[];
  prescriptions: { label: string; url: string }[];
  timeline: { id: string; title: string; time: string; complete: boolean }[];
};

function dash(s: string | undefined): string {
  return s?.trim() || "—";
}

export function presentAppointmentDetail(
  a: ApiAdminAppointmentDetail,
): AppointmentDetailView {
  const displayId = a.bookingId?.trim() || a.id;
  const base = presentAppointmentRow({
    id: a.id,
    bookingId: a.bookingId,
    displayId,
    status: a.status,
    consultType: a.consultType,
    appointmentDate: a.appointmentDate,
    appointmentTimeLabel: a.appointmentTimeLabel,
    slotStartTime: a.slotStartTime,
    doctorId: a.doctorId,
    doctorName: a.doctorName,
    doctorSpecialty: a.doctorSpecialty,
    patientFullName: a.patientFullName,
    patientMobile: a.patientMobile,
    consultationFeeInr: a.consultationFeeInr,
    customerUserId: a.customerUserId,
    createdAt: a.createdAt,
  });

  const medicalDocuments =
    a.medicalDocumentUrls
      ?.filter((u) => u?.trim())
      .map((url, i) => ({ label: `Medical document ${i + 1}`, url: url.trim() })) ?? [];
  const prescriptions =
    a.prescriptionDocumentUrls
      ?.filter((u) => u?.trim())
      .map((url, i) => ({ label: `Prescription ${i + 1}`, url: url.trim() })) ?? [];

  return {
    ...base,
    bookingId: a.bookingId,
    displayId,
    patientEmail: dash(a.patientEmail),
    patientDob: dash(a.patientDateOfBirth),
    patientGender: dash(a.patientGender),
    patientNotes: dash(a.patientNotes),
    clinicName: dash(a.clinicName),
    clinicAddress: dash(a.clinicAddress),
    cancellationReason: dash(a.cancellationReason),
    doctorNotes: dash(a.doctorCompletionNotes),
    medicalDocuments,
    prescriptions,
    timeline: a.timeline ?? [],
  };
}