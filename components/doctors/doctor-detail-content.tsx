"use client";

import {
  doctorActivity,
  doctorDocuments,
  doctorInfoTabs,
  doctorRecentAppointments,
  doctorSchedule,
  type DoctorDetail,
} from "@/lib/doctor-detail-data";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  BadgeCheck,
  Ban,
  Briefcase,
  Building2,
  CalendarCheck,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  Download,
  FileCheck,
  FilePlus,
  FileText,
  FileUp,
  GraduationCap,
  History,
  IdCard,
  Languages,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Send,
  ShieldAlert,
  ShieldCheck,
  Star,
  Stethoscope,
  TrendingUp,
  User,
  UserCheck,
  Wallet,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export function DoctorDetailContent({ doctor }: { doctor: DoctorDetail }) {
  const [activeTab, setActiveTab] = useState(0);
  const [moreOpen, setMoreOpen] = useState(false);
  const [disableOpen, setDisableOpen] = useState(false);

  return (
    <div className="flex flex-col gap-gutter-lg">
      <section
        aria-label="Doctor header actions"
        className="flex flex-wrap items-center justify-between gap-gutter-md"
      >
        <div className="flex flex-wrap items-center gap-gutter-md">
          <Link
            href="/doctors"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded bg-surface border border-outline text-on-surface hover:bg-surface-subtle font-label text-label-md transition-colors duration-state-change card-shadow"
          >
            <ArrowLeft className="w-4 h-4 text-text-muted" aria-hidden />
            Back to Doctors
          </Link>
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="font-headline text-headline-md text-on-surface">
              {doctor.name}
            </h2>
            <span className="px-2 py-0.5 rounded bg-surface border border-outline font-label text-label-md text-primary tabular-nums">
              {doctor.publicId}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-md whitespace-nowrap">
              <BadgeCheck className="w-3.5 h-3.5" aria-hidden />
              Approved
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-accent-tint text-secondary font-label text-label-md whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-success" />
              Active
            </span>
          </div>
        </div>

        <div className="flex items-center gap-gutter-sm relative">
          <button
            type="button"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg transition-colors duration-state-change card-shadow whitespace-nowrap"
          >
            <Pencil className="w-4 h-4" aria-hidden />
            Edit Doctor
          </button>
          <button
            type="button"
            aria-label="More actions"
            aria-expanded={moreOpen}
            onClick={() => setMoreOpen((v) => !v)}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded bg-surface border border-outline text-on-surface hover:bg-surface-subtle font-label text-label-lg transition-colors duration-state-change card-shadow whitespace-nowrap"
          >
            More Actions
            <ChevronDown className="w-4 h-4 text-text-muted" aria-hidden />
          </button>
          {moreOpen && (
            <div className="absolute right-0 top-11 z-30 w-56 bg-surface rounded-md border border-outline card-shadow py-1.5">
              <MenuRow icon={<Pencil className="w-4 h-4 text-text-muted" />}>
                Edit Doctor Information
              </MenuRow>
              <MenuRow icon={<FileCheck className="w-4 h-4 text-text-muted" />}>
                Review Documents
              </MenuRow>
              <MenuRow
                icon={<CalendarCheck className="w-4 h-4 text-text-muted" />}
              >
                View Appointments
              </MenuRow>
              <div className="my-1 border-t border-outline" />
              <MenuRow
                icon={<Ban className="w-4 h-4" />}
                className="text-danger hover:bg-danger-container/60"
                onClick={() => {
                  setDisableOpen(true);
                  setMoreOpen(false);
                }}
              >
                Disable Account
              </MenuRow>
            </div>
          )}
        </div>
      </section>

      <section
        aria-label="Doctor Profile Overview"
        className="bg-surface rounded-md border border-outline card-shadow overflow-hidden"
      >
        <div className="bg-primary-tint px-gutter-lg py-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
          <div className="lg:col-span-5 flex items-center gap-gutter-md">
            <div className="w-20 h-20 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline text-headline-lg shrink-0 border-2 border-surface shadow-sm">
              {doctor.initials}
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-headline text-headline-md text-on-surface">
                  {doctor.name}
                </h2>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-md">
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden />
                  Verified
                </span>
              </div>
              <p className="font-title text-title-md text-primary">
                {doctor.specialtyTitle}
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-label text-label-md text-text-muted tabular-nums">
                <span>ID: {doctor.publicId}</span>
                <span>Reg: {doctor.regNumber}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 gap-x-gutter-md gap-y-2 border-t lg:border-t-0 lg:border-l border-outline-strong/40 pt-3 lg:pt-0 lg:pl-gutter-lg">
            <MetaRow icon={<Mail className="w-3.5 h-3.5" />} truncate>
              {doctor.email}
            </MetaRow>
            <MetaRow icon={<Phone className="w-3.5 h-3.5" />}>
              {doctor.phone}
            </MetaRow>
            <MetaRow icon={<Briefcase className="w-3.5 h-3.5" />}>
              {doctor.experience}
            </MetaRow>
            <MetaRow icon={<MapPin className="w-3.5 h-3.5" />}>
              {doctor.location}
            </MetaRow>
            <div className="sm:col-span-2 flex items-center gap-2 font-body text-body-sm text-on-surface">
              <Languages className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden />
              {doctor.languages}
            </div>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-2 border-t lg:border-t-0 lg:border-l border-outline-strong/40 pt-3 lg:pt-0 lg:pl-gutter-lg">
            <StatusRow label="Account Status" value="Active" active />
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-label-md text-text-muted">
                Registration
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">
                Approved
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-label-md text-text-muted">
                Availability
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-surface text-primary border border-outline font-label text-label-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                Available
              </span>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-label="Doctor Performance Metrics"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch"
      >
        <MetricCard
          label="Total Appointments"
          value="486"
          icon={<CalendarCheck className="w-4 h-4" aria-hidden />}
          iconClass="bg-primary-tint text-primary"
          footer={
            <span className="inline-flex items-center gap-1 font-label text-label-md text-success">
              <TrendingUp className="w-3.5 h-3.5" aria-hidden />
              +14.6% this month
            </span>
          }
        />
        <MetricCard
          label="Completed Appointments"
          value="412"
          icon={<CheckCircle2 className="w-4 h-4" aria-hidden />}
          iconClass="bg-success-container text-success"
          footer={
            <span className="inline-flex items-center gap-1.5 font-label text-label-md text-success">
              <span className="w-1.5 h-1.5 rounded-full bg-success" />
              84.8% completion rate
            </span>
          }
        />
        <MetricCard
          label="Total Earnings"
          value="₹2,46,500"
          icon={<Wallet className="w-4 h-4" aria-hidden />}
          iconClass="bg-accent-tint text-secondary"
          footer={
            <span className="inline-flex items-center gap-1 font-label text-label-md text-success">
              <TrendingUp className="w-3.5 h-3.5" aria-hidden />
              +11.2% vs last month
            </span>
          }
        />
        <MetricCard
          label="Average Rating"
          value="4.8 / 5"
          icon={<Star className="w-4 h-4" aria-hidden />}
          iconClass="bg-warning-container text-warning"
          footer={
            <span className="font-label text-label-md text-text-muted">
              198 verified reviews
            </span>
          }
        />
      </section>

      <section
        aria-label="Doctor information tabs"
        className="bg-surface rounded-md border border-outline px-gutter-md card-shadow overflow-x-auto"
      >
        <div
          role="tablist"
          aria-label="Doctor profile sections"
          className="flex items-center gap-gutter-md min-w-max"
        >
          {doctorInfoTabs.map((label, i) => (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={activeTab === i}
              onClick={() => setActiveTab(i)}
              className={`py-3.5 border-b-2 font-label text-label-lg transition-colors duration-state-change ${
                activeTab === i
                  ? "border-primary text-primary"
                  : "border-transparent text-text-muted hover:text-on-surface"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      <section
        aria-label="Personal and Medical Information"
        className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch"
      >
        <InfoCard title="Personal Information" icon={<User className="w-4 h-4 text-primary" />}>
          <Field label="Full Name" value={doctor.name} title />
          <Field label="Date of Birth" value="14 August 1988" />
          <Field label="Gender" value="Female" />
          <Field label="Phone Number" value={doctor.phone} />
          <Field label="Email Address" value={doctor.email} />
          <Field
            label="Profile Photo"
            value="dr_anjali_menon.jpg (Verified)"
            success
          />
          <div className="sm:col-span-2">
            <Field
              label="Residential Address"
              value="24B, Marine Drive Residency, Ernakulam, Kochi, Kerala - 682011"
            />
          </div>
        </InfoCard>

        <article className="bg-surface rounded-md border border-outline card-shadow flex flex-col h-full">
          <div className="px-gutter-lg py-gutter-md border-b border-outline flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-primary" aria-hidden />
              <h3 className="font-headline text-headline-sm text-on-surface">
                Medical Credentials
              </h3>
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-md">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden />
              Registration Verified
            </span>
          </div>
          <div className="p-gutter-lg grid grid-cols-1 sm:grid-cols-2 gap-x-gutter-lg gap-y-gutter-md">
            <Field label="Medical Registration Number" value={doctor.regNumber} title primary />
            <Field
              label="Medical Council"
              value="Travancore-Cochin Medical Council"
            />
            <Field label="Registration State" value="Kerala" />
            <Field
              label="Qualification"
              value="MBBS, MD (General Medicine)"
              title
            />
            <Field
              label="University / Institution"
              value="Govt. Medical College, Kozhikode"
            />
            <Field label="Year of Graduation" value="2015" />
            <div className="sm:col-span-2">
              <Field label="Specialty" value={doctor.specialtyTitle} />
            </div>
          </div>
        </article>
      </section>

      <section
        aria-label="Professional Details"
        className="bg-surface rounded-md border border-outline card-shadow"
      >
        <div className="px-gutter-lg py-gutter-md border-b border-outline flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Stethoscope className="w-4 h-4 text-primary" aria-hidden />
            <h3 className="font-headline text-headline-sm text-on-surface">
              Professional Details
            </h3>
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-primary-tint text-primary">
            <span className="font-label text-label-md">Consultation Fee:</span>
            <span className="font-headline text-headline-sm tabular-nums">
              ₹500
            </span>
          </div>
        </div>
        <div className="p-gutter-lg grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
          <Field label="Primary Specialty" value={doctor.specialtyTitle} title />
          <Field label="Secondary Specialty" value="Internal Medicine" />
          <Field label="Years of Experience" value="11 Years" />
          <Field label="Consultation Type" value="In-Clinic / Video" />
          <div className="md:col-span-2 flex flex-col gap-1">
            <span className="font-label text-label-md text-text-muted">
              Professional Bio
            </span>
            <p className="font-body text-body-sm text-on-surface text-pretty">
              Senior general physician with 11+ years of clinical experience in
              preventive medicine, chronic disease management, and acute care.
            </p>
          </div>
          <div className="md:col-span-2 flex flex-col gap-1">
            <span className="font-label text-label-md text-text-muted">
              Professional Experience & Languages
            </span>
            <p className="font-body text-body-sm text-on-surface text-pretty">
              Consultant Physician at Aster Medcity Kochi (2018–2023); Senior
              Resident at Govt. Medical College (2015–2018). Languages: English,
              Malayalam, Hindi.
            </p>
          </div>
        </div>
      </section>

      <section
        aria-label="Practice Information"
        className="bg-surface rounded-md border border-outline card-shadow overflow-hidden"
      >
        <div className="px-gutter-lg py-gutter-md border-b border-outline flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-primary" aria-hidden />
            <h3 className="font-headline text-headline-sm text-on-surface">
              Practice Information
            </h3>
          </div>
          <span className="font-label text-label-md text-text-muted tabular-nums">
            9.9674° N, 76.2886° E
          </span>
        </div>
        <div className="p-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-gutter-lg gap-y-gutter-md">
            <RouteField
              label="Clinic / Hospital Name"
              value="Menon Health & Wellness Clinic"
              span
            />
            <RouteField
              label="Practice Address"
              value="2nd Floor, MG Road Medical Plaza, Ravipuram"
              span
            />
            <RouteField label="City & District" value="Kochi, Ernakulam" />
            <RouteField label="State & Pincode" value="Kerala · 682016" />
            <RouteField
              label="Clinic Contact Number"
              value="+91 484 235 6120"
            />
            <RouteField
              label="Coordinates"
              value="9.9674° N, 76.2886° E"
            />
          </div>
          <div className="lg:col-span-5">
            <ClinicMapPreview />
          </div>
        </div>
      </section>

      <section
        aria-label="Submitted Documents"
        className="bg-surface rounded-md border border-outline card-shadow"
      >
        <div className="px-gutter-lg py-gutter-md border-b border-outline flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <FileCheck className="w-4 h-4 text-primary" aria-hidden />
            <h3 className="font-headline text-headline-sm text-on-surface">
              Submitted Documents
            </h3>
          </div>
          <span className="font-label text-label-md text-text-muted">
            3 Verified · 1 Pending Review
          </span>
        </div>
        <div className="p-gutter-lg grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
          {doctorDocuments.map((doc) => (
            <article
              key={doc.title}
              className="rounded-md border border-outline bg-surface-subtle p-gutter-md flex flex-col justify-between gap-gutter-sm"
            >
              <DocPreview doc={doc} />
              <div className="flex flex-col gap-1">
                <h4 className="font-title text-title-md text-on-surface">
                  {doc.title}
                </h4>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-label-sm text-text-muted tabular-nums">
                    {doc.uploaded}
                  </span>
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full font-label text-label-sm ${doc.statusClass}`}
                  >
                    {doc.status}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  className="flex-1 py-1.5 rounded border border-outline bg-surface text-primary hover:bg-primary-tint font-label text-label-md"
                >
                  View Document
                </button>
                <button
                  type="button"
                  aria-label={`Download ${doc.title}`}
                  className="w-8 h-8 rounded border border-outline bg-surface text-text-muted hover:text-primary flex items-center justify-center"
                >
                  <Download className="w-4 h-4" aria-hidden />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        aria-label="Schedule and Recent Appointments"
        className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch"
      >
        <article className="lg:col-span-5 bg-surface rounded-md border border-outline card-shadow flex flex-col h-full">
          <div className="px-gutter-lg py-gutter-md border-b border-outline flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <CalendarClock className="w-4 h-4 text-primary" aria-hidden />
              <h3 className="font-headline text-headline-sm text-on-surface">
                Schedule & Availability
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-success" />
              Available
            </span>
          </div>
          <div className="p-gutter-lg flex flex-col gap-2.5">
            {doctorSchedule.map((row, i) => (
              <div
                key={row.day}
                className={`flex items-center justify-between py-1.5 ${
                  i < doctorSchedule.length - 1 ? "border-b border-outline" : ""
                }`}
              >
                <span
                  className={`font-title text-title-md ${
                    row.unavailable ? "text-text-muted" : "text-on-surface"
                  }`}
                >
                  {row.day}
                </span>
                {row.unavailable ? (
                  <span className="px-2 py-0.5 rounded-full bg-surface-muted text-text-muted font-label text-label-sm">
                    Unavailable
                  </span>
                ) : (
                  <div className="text-right">
                    <p className="font-body text-body-sm text-on-surface tabular-nums">
                      {row.hours}
                    </p>
                    <span className="font-label text-label-sm text-primary">
                      {row.mode}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </article>

        <article className="lg:col-span-7 bg-surface rounded-md border border-outline card-shadow overflow-hidden flex flex-col h-full">
          <div className="px-gutter-lg py-gutter-md border-b border-outline flex items-center justify-between gap-2">
            <div>
              <h3 className="font-headline text-headline-sm text-on-surface">
                Recent Appointments
              </h3>
              <p className="font-body text-body-sm text-text-muted mt-0.5">
                Latest 5 patient consultations with {doctor.name}.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 font-label text-label-md text-primary">
              View All Appointments
              <ArrowRight className="w-4 h-4" aria-hidden />
            </span>
          </div>
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-subtle border-b border-outline">
                  {[
                    "Appointment ID",
                    "Patient Name",
                    "Date",
                    "Type",
                    "Fee",
                    "Status",
                  ].map((col, i) => (
                    <th
                      key={col}
                      scope="col"
                      className={`py-3 font-label text-label-md text-text-muted whitespace-nowrap ${
                        i === 0
                          ? "pl-gutter-lg pr-2.5"
                          : i === 5
                            ? "pl-2.5 pr-gutter-lg"
                            : "px-2.5"
                      }`}
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-outline">
                {doctorRecentAppointments.map((apt) => (
                  <tr key={apt.id} className="hover:bg-surface-subtle">
                    <td className="pl-gutter-lg pr-2.5 py-3 font-title text-title-md text-primary tabular-nums whitespace-nowrap">
                      {apt.id}
                    </td>
                    <td className="px-2.5 py-3 font-body text-body-sm text-on-surface whitespace-nowrap">
                      {apt.patient}
                    </td>
                    <td className="px-2.5 py-3 font-body text-body-sm text-text-muted tabular-nums whitespace-nowrap">
                      {apt.date}
                    </td>
                    <td className="px-2.5 py-3 font-body text-body-sm text-on-surface whitespace-nowrap">
                      {apt.type}
                    </td>
                    <td className="px-2.5 py-3 font-title text-title-md text-on-surface tabular-nums whitespace-nowrap">
                      {apt.fee}
                    </td>
                    <td className="pl-2.5 pr-gutter-lg py-3 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-label-md ${apt.statusClass}`}
                      >
                        {apt.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>
      </section>

      <section
        aria-label="Recent Activity and Administrative Actions"
        className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start"
      >
        <article className="lg:col-span-7 bg-surface rounded-md border border-outline card-shadow">
          <div className="px-gutter-lg py-gutter-md border-b border-outline flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <History className="w-4 h-4 text-primary" aria-hidden />
              <h3 className="font-headline text-headline-sm text-on-surface">
                Recent Activity Timeline
              </h3>
            </div>
            <span className="font-label text-label-md text-text-muted">
              7 Events
            </span>
          </div>
          <div className="p-gutter-lg">
            <ol className="relative border-l border-outline ml-3 flex flex-col gap-gutter-md">
              {doctorActivity.map((ev) => (
                <li key={ev.title} className="pl-6 relative">
                  <ActivityIcon type={ev.icon} />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-title text-title-md text-on-surface">
                      {ev.title}
                    </span>
                    <span className="font-label text-label-md text-text-muted tabular-nums">
                      {ev.time}
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-text-muted mt-0.5">
                    {ev.actor}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </article>

        <article className="lg:col-span-5 bg-surface rounded-md border border-outline card-shadow">
          <div className="px-gutter-lg py-gutter-md border-b border-outline flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-primary" aria-hidden />
              <h3 className="font-headline text-headline-sm text-on-surface">
                Administrative Actions
              </h3>
            </div>
            <span className="font-label text-label-sm text-text-muted">
              Approved Profile
            </span>
          </div>
          <div className="p-gutter-lg flex flex-col gap-gutter-sm">
            <button
              type="button"
              className="w-full inline-flex items-center justify-center gap-2 px-gutter-md py-2 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg transition-colors duration-state-change"
            >
              <Pencil className="w-4 h-4" aria-hidden />
              Edit Doctor Information
            </button>
            <button
              type="button"
              className="w-full inline-flex items-center justify-center gap-2 px-gutter-md py-2 rounded border border-outline bg-surface text-on-surface hover:bg-surface-subtle font-label text-label-lg transition-colors duration-state-change"
            >
              <FileCheck className="w-4 h-4 text-primary" aria-hidden />
              Review Documents
            </button>
            <div className="pt-2 border-t border-outline">
              <button
                type="button"
                onClick={() => setDisableOpen(true)}
                className="w-full inline-flex items-center justify-center gap-2 px-gutter-md py-2 rounded bg-danger-container text-on-danger-container hover:opacity-90 font-label text-label-lg transition-colors duration-state-change"
              >
                <Ban className="w-4 h-4" aria-hidden />
                Disable Account
              </button>
            </div>
          </div>
        </article>
      </section>

      {disableOpen && (
        <div
          role="dialog"
          aria-modal
          className="fixed inset-0 z-50 bg-on-surface/40 flex items-center justify-center p-gutter-md"
          onClick={() => setDisableOpen(false)}
        >
          <div
            className="bg-surface rounded-md border border-outline card-shadow max-w-md w-full p-gutter-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-gutter-sm">
              <div className="w-10 h-10 rounded-full bg-danger-container text-danger flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" aria-hidden />
              </div>
              <div>
                <h3 className="font-headline text-headline-sm text-on-surface">
                  Disable {doctor.name}?
                </h3>
                <p className="font-body text-body-sm text-text-muted mt-1">
                  Disabling this account will pause new appointment bookings
                  until re-enabled by an administrator.
                </p>
              </div>
            </div>
            <div className="mt-gutter-md flex flex-col gap-1.5">
              <label
                htmlFor="disable-reason-input"
                className="font-label text-label-md text-on-surface"
              >
                Reason for Disabling (Required)
              </label>
              <textarea
                id="disable-reason-input"
                rows={3}
                required
                placeholder="Enter reason for disabling doctor account..."
                className="w-full p-2.5 rounded border border-outline bg-surface-subtle text-body-sm text-on-surface placeholder:text-text-secondary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="flex items-center justify-end gap-gutter-sm mt-gutter-lg">
              <button
                type="button"
                onClick={() => setDisableOpen(false)}
                className="px-gutter-md py-2 rounded border border-outline bg-surface text-on-surface hover:bg-surface-subtle font-label text-label-md"
              >
                Keep Active
              </button>
              <button
                type="button"
                onClick={() => setDisableOpen(false)}
                className="px-gutter-md py-2 rounded bg-danger text-on-primary hover:opacity-90 font-label text-label-md"
              >
                Confirm Disable
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function MenuRow({
  children,
  icon,
  className = "",
  onClick,
}: {
  children: React.ReactNode;
  icon: React.ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full px-3.5 py-2 text-left flex items-center gap-2 font-body text-body-sm text-on-surface hover:bg-surface-subtle ${className}`}
    >
      {icon}
      {children}
    </button>
  );
}

function MetaRow({
  icon,
  children,
  truncate,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
  truncate?: boolean;
}) {
  return (
    <div className="flex items-center gap-2 font-body text-body-sm text-on-surface">
      <span className="text-primary shrink-0" aria-hidden>
        {icon}
      </span>
      <span className={truncate ? "truncate" : undefined}>{children}</span>
    </div>
  );
}

function StatusRow({
  label,
  value,
  active,
}: {
  label: string;
  value: string;
  active?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="font-label text-label-md text-text-muted">{label}</span>
      <span
        className={`inline-flex items-center gap-1.5 font-title text-title-md ${
          active ? "text-success" : ""
        }`}
      >
        {active && <span className="w-2 h-2 rounded-full bg-success" />}
        {value}
      </span>
    </div>
  );
}

function MetricCard({
  label,
  value,
  icon,
  iconClass,
  footer,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
  iconClass: string;
  footer: React.ReactNode;
}) {
  return (
    <article className="bg-surface rounded-md border border-outline p-gutter-md card-shadow flex flex-col justify-between h-full">
      <div className="flex items-start justify-between gap-2">
        <p className="font-label text-label-md text-text-muted">{label}</p>
        <div
          className={`w-9 h-9 rounded flex items-center justify-center shrink-0 ${iconClass}`}
        >
          {icon}
        </div>
      </div>
      <p className="font-headline text-headline-lg text-on-surface tabular-nums mt-2">
        {value}
      </p>
      <div className="mt-2">{footer}</div>
    </article>
  );
}

function InfoCard({
  title,
  icon,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <article className="bg-surface rounded-md border border-outline card-shadow flex flex-col h-full">
      <div className="px-gutter-lg py-gutter-md border-b border-outline flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {icon}
          <h3 className="font-headline text-headline-sm text-on-surface">
            {title}
          </h3>
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-outline text-primary hover:bg-primary-tint font-label text-label-md transition-colors duration-state-change"
        >
          <Pencil className="w-3.5 h-3.5" aria-hidden />
          Edit Details
        </button>
      </div>
      <div className="p-gutter-lg grid grid-cols-1 sm:grid-cols-2 gap-x-gutter-lg gap-y-gutter-md">
        {children}
      </div>
    </article>
  );
}

function Field({
  label,
  value,
  title,
  primary,
  success,
}: {
  label: string;
  value: string;
  title?: boolean;
  primary?: boolean;
  success?: boolean;
}) {
  const valueClass = title
    ? primary
      ? "font-title text-title-md text-primary tabular-nums"
      : "font-title text-title-md text-on-surface"
    : success
      ? "font-body text-body-sm text-success"
      : "font-body text-body-md text-on-surface";
  return (
    <div className="flex flex-col gap-0.5">
      <span className="font-label text-label-md text-text-muted">{label}</span>
      <span className={`${valueClass} tabular-nums`}>{value}</span>
    </div>
  );
}

function RouteField({
  label,
  value,
  span,
}: {
  label: string;
  value: string;
  span?: boolean;
}) {
  return (
    <div className={`flex flex-col gap-0.5 ${span ? "sm:col-span-2" : ""}`}>
      <span className="font-label text-label-md text-text-muted">{label}</span>
      <span
        className={
          label.includes("Clinic")
            ? "font-title text-title-md text-on-surface"
            : "font-body text-body-md text-on-surface tabular-nums"
        }
      >
        {value}
      </span>
    </div>
  );
}

function DocPreview({ doc }: { doc: (typeof doctorDocuments)[number] }) {
  return (
    <div className="rounded border border-outline bg-surface h-28 p-3 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <span
          className={`px-1.5 py-0.5 rounded font-label text-label-sm ${doc.tagClass}`}
        >
          {doc.tag}
        </span>
        {doc.preview === "license" && (
          <FileText className="w-4 h-4 text-primary" aria-hidden />
        )}
        {doc.preview === "degree" && (
          <GraduationCap className="w-4 h-4 text-primary" aria-hidden />
        )}
        {doc.preview === "id" && (
          <IdCard className="w-4 h-4 text-primary" aria-hidden />
        )}
        {doc.preview === "extra" && (
          <FilePlus className="w-4 h-4 text-warning" aria-hidden />
        )}
      </div>
      {doc.preview === "id" ? (
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-surface-muted shrink-0" />
          <div className="flex-1 space-y-1.5">
            <div className="h-2 w-full rounded bg-surface-muted" />
            <div className="h-2 w-2/3 rounded bg-surface-muted" />
          </div>
        </div>
      ) : (
        <div className="space-y-1.5">
          <div className="h-2 w-3/4 rounded bg-surface-muted" />
          <div className="h-2 w-1/2 rounded bg-surface-muted" />
        </div>
      )}
      <span className="font-label text-label-sm text-text-muted tabular-nums">
        {doc.ref}
      </span>
    </div>
  );
}

function ActivityIcon({ type }: { type: (typeof doctorActivity)[number]["icon"] }) {
  const base =
    "absolute -left-3 top-0.5 w-6 h-6 rounded-full flex items-center justify-center border border-outline";
  switch (type) {
    case "completed":
      return (
        <span className={`${base} bg-accent-tint text-secondary`}>
          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden />
        </span>
      );
    case "approved":
    case "verified":
      return (
        <span className={`${base} bg-success-container text-success`}>
          {type === "approved" ? (
            <BadgeCheck className="w-3.5 h-3.5" aria-hidden />
          ) : (
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden />
          )}
        </span>
      );
    case "submit":
      return (
        <span className={`${base} bg-primary-tint text-primary`}>
          <Send className="w-3.5 h-3.5" aria-hidden />
        </span>
      );
    case "upload":
    case "profile":
      return (
        <span className={`${base} bg-primary-tint text-primary`}>
          {type === "upload" ? (
            <FileUp className="w-3.5 h-3.5" aria-hidden />
          ) : (
            <UserCheck className="w-3.5 h-3.5" aria-hidden />
          )}
        </span>
      );
    default:
      return (
        <span className={`${base} bg-surface-muted text-text-muted`}>
          <Stethoscope className="w-3.5 h-3.5" aria-hidden />
        </span>
      );
  }
}

function ClinicMapPreview() {
  return (
    <div className="relative rounded-md border border-outline bg-surface-subtle overflow-hidden h-52 flex items-center justify-center">
      <svg
        viewBox="0 0 400 200"
        className="w-full h-full"
        role="img"
        aria-label="Map preview showing Menon Health and Wellness Clinic in Kochi"
      >
        <rect width="400" height="200" fill="#EFF5F5" />
        <rect x="24" y="20" width="90" height="55" rx="4" fill="#E1ECEB" />
        <rect x="134" y="20" width="110" height="55" rx="4" fill="#E1ECEB" />
        <rect x="264" y="20" width="112" height="55" rx="4" fill="#E1ECEB" />
        <rect x="24" y="95" width="90" height="80" rx="4" fill="#E1ECEB" />
        <rect x="134" y="95" width="110" height="80" rx="4" fill="#D5E7E5" />
        <rect x="264" y="95" width="112" height="80" rx="4" fill="#E1ECEB" />
        <line x1="0" y1="85" x2="400" y2="85" stroke="#FFFFFF" strokeWidth="8" />
        <line x1="124" y1="0" x2="124" y2="200" stroke="#FFFFFF" strokeWidth="6" />
        <line x1="254" y1="0" x2="254" y2="200" stroke="#FFFFFF" strokeWidth="6" />
        <text
          x="155"
          y="88"
          fontFamily="Inter, sans-serif"
          fontSize="9"
          fill="#576060"
          fontWeight="500"
        >
          MG Road
        </text>
        <circle cx="190" cy="128" r="22" fill="#36C9A5" fillOpacity="0.22" />
        <path
          d="M190 96 C178 96 170 105 170 116 C170 129 190 144 190 144 C190 144 210 129 210 116 C210 105 202 96 190 96 Z"
          fill="#004D4D"
        />
        <circle cx="190" cy="116" r="6" fill="#36C9A5" />
      </svg>
      <div className="absolute bottom-2.5 left-2.5 right-2.5 px-3 py-1.5 rounded bg-surface/95 border border-outline flex items-center justify-between gap-2">
        <span className="font-label text-label-md text-on-surface">
          Menon Health & Wellness Clinic
        </span>
        <span className="font-label text-label-sm text-primary">Kochi</span>
      </div>
    </div>
  );
}