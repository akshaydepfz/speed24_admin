import { AppointmentDetailView } from "@/components/appointments/appointment-detail-view";
import { fetchAdminAppointment } from "@/lib/api/admin-appointments";
import { presentAppointmentDetail } from "@/lib/appointments/present-detail";
import Link from "next/link";
import { notFound } from "next/navigation";

type LoaderProps = { params: Promise<{ id: string }> };

export async function AppointmentDetailPageLoader({ params }: LoaderProps) {
  const { id } = await params;
  const result = await fetchAdminAppointment(id);

  if (!result.ok) {
    if (result.status === 404) notFound();
    return (
      <div className="flex flex-col gap-gutter-md">
        <p
          role="alert"
          className="rounded border border-danger/30 bg-danger-container px-gutter-md py-3 font-body text-body-sm text-on-danger-container"
        >
          {result.message}
        </p>
        <Link
          href="/appointments"
          className="font-label text-label-md text-primary hover:underline w-fit"
        >
          Back to appointments
        </Link>
      </div>
    );
  }

  const appointment = presentAppointmentDetail(result.data.appointment);
  return <AppointmentDetailView appointment={appointment} />;
}