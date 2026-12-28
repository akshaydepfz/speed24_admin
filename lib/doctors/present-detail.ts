import type { ApiAdminDoctorDetail } from "@/lib/api/admin-doctors";
import { presentDoctorRow } from "@/lib/doctors/present";
import type { DoctorRow } from "@/lib/doctors/types";

export type DoctorDetailView = DoctorRow & {
  displayId: string;
  appointmentCount: number;
  dateOfBirth: string;
  gender: string;
  alternateContact: string;
  addressLine: string;
  pinCode: string;
  medicalCollege: string;
  yearsOfExperience: string;
  qualifications: string;
  languages: string;
  professionalBio: string;
  hospitalClinicName: string;
  currentDesignation: string;
  practiceAddress: string;
  practiceCity: string;
  practiceState: string;
  registrationType: string;
  registrationYear: string;
  profilePhotoUrl?: string;
  documents: { label: string; url: string }[];
};

function dash(s: string | undefined): string {
  return s?.trim() || "—";
}

function joinList(items: string[] | undefined): string {
  if (!items?.length) return "—";
  return items.filter(Boolean).join(", ");
}

export function presentDoctorDetail(d: ApiAdminDoctorDetail): DoctorDetailView {
  const base = presentDoctorRow({
    id: d.id,
    displayId: d.displayId,
    fullName: d.fullName,
    primarySpecialization: d.primarySpecialization,
    medicalRegistrationNumber: d.medicalRegistrationNumber,
    registrationCouncil: d.registrationCouncil,
    phoneNumber: d.phoneNumber,
    professionalEmail: d.professionalEmail,
    city: d.city ?? d.practiceCity,
    state: d.state ?? d.practiceState,
    consultationFee: d.consultationFee ?? 0,
    consultationType: d.consultationType,
    registrationStatus: d.registrationStatus ?? "draft",
    accountStatus: d.accountStatus ?? "pending",
    createdAt: d.createdAt,
    appointmentCount: d.appointmentCount,
  });

  const addr = [d.addressLine1, d.addressLine2].map((s) => s?.trim()).filter(Boolean);

  const docs =
    d.documents
      ?.filter((doc) => doc.fileUrl?.trim())
      .map((doc) => ({
        label: doc.title?.trim() || doc.fileName || "Document",
        url: doc.fileUrl!.trim(),
      })) ?? [];

  return {
    ...base,
    displayId: d.displayId,
    appointmentCount: d.appointmentCount,
    dateOfBirth: dash(d.dateOfBirth),
    gender: dash(d.gender),
    alternateContact: dash(d.alternateContact),
    addressLine: addr.length ? addr.join(", ") : "—",
    pinCode: dash(d.pinCode),
    medicalCollege: dash(d.medicalCollege),
    yearsOfExperience: dash(d.yearsOfExperience),
    qualifications: joinList(d.qualifications),
    languages: joinList(d.languagesSpoken),
    professionalBio: dash(d.professionalBio),
    hospitalClinicName: dash(d.hospitalClinicName),
    currentDesignation: dash(d.currentDesignation),
    practiceAddress: dash(d.practiceAddress),
    practiceCity: dash(d.practiceCity),
    practiceState: dash(d.practiceState),
    registrationType: dash(d.registrationType),
    registrationYear: dash(d.registrationYear),
    profilePhotoUrl: d.profilePhotoUrl?.trim() || undefined,
    documents: docs,
  };
}