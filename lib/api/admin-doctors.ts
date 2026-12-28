import "server-only";

import { adminApiGet } from "@/lib/api/admin-fetch";

export type ApiAdminDoctorListItem = {
  id: string;
  displayId: string;
  fullName: string;
  primarySpecialization?: string;
  medicalRegistrationNumber?: string;
  registrationCouncil?: string;
  phoneNumber: string;
  professionalEmail?: string;
  city?: string;
  state?: string;
  consultationFee: number;
  consultationType?: string;
  registrationStatus: string;
  accountStatus: string;
  registrationSubmittedAt?: string;
  createdAt: string;
  appointmentCount: number;
};

export type ApiAdminDoctorCounts = {
  all: number;
  approved: number;
  pendingVerification: number;
  submitted: number;
  rejected: number;
  draft: number;
  disabled: number;
  activeConsulting: number;
};

export type ApiAdminDoctorsList = {
  doctors: ApiAdminDoctorListItem[];
  counts: ApiAdminDoctorCounts;
  pagination: { page: number; limit: number; total: number };
};

export type ApiAdminDoctorDocument = {
  id: string;
  title: string;
  fileName: string;
  uploadedAt: string;
  status: string;
  fileUrl?: string;
};

export type ApiAdminDoctorDetail = {
  id: string;
  displayId: string;
  firebaseUid: string;
  createdAt: string;
  registrationSubmittedAt?: string;
  appointmentCount: number;
  fullName: string;
  professionalEmail: string;
  phoneNumber: string;
  dateOfBirth?: string;
  gender?: string;
  alternateContact?: string;
  addressLine1?: string;
  addressLine2?: string;
  city?: string;
  state?: string;
  pinCode?: string;
  medicalRegistrationNumber?: string;
  registrationCouncil?: string;
  registrationState?: string;
  registrationYear?: string;
  registrationType?: string;
  professionalDisplayName?: string;
  primarySpecialization?: string;
  additionalSpecializations?: string[];
  qualifications?: string[];
  yearsOfExperience?: string;
  medicalCollege?: string;
  additionalQualifications?: string[];
  professionalBio?: string;
  hospitalClinicName?: string;
  currentDesignation?: string;
  practiceCity?: string;
  practiceAddress?: string;
  practiceState?: string;
  practicePinCode?: string;
  clinicLocationNotes?: string;
  practicingIndependently?: boolean;
  consultationType?: string;
  languagesSpoken?: string[];
  consultationFee?: number;
  profilePhotoUrl?: string;
  accountStatus?: string;
  registrationStatus?: string;
  documents?: ApiAdminDoctorDocument[];
};

export async function fetchAdminDoctors(params: {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
}) {
  return adminApiGet<ApiAdminDoctorsList>("/api/v1/admin/doctors", {
    page: params.page ?? 1,
    limit: params.limit ?? 20,
    search: params.search,
    status: params.status === "all" ? undefined : params.status,
  });
}

export async function fetchAdminDoctor(doctorId: string) {
  return adminApiGet<{ doctor: ApiAdminDoctorDetail }>(
    `/api/v1/admin/doctors/${encodeURIComponent(doctorId.trim())}`,
  );
}