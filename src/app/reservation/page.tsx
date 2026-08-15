import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import ReservationForm from "@/components/forms/ReservationForm";
import InlineReservationForm from "@/components/forms/InlineReservationForm";
import { SITE } from "@/lib/constants";
import { IMAGES } from "@/lib/images";

export const metadata = {
  title: `Reservation | ${SITE.fullName}`,
};

export default function ReservationPage() {
  return (
    <>
      <section className="relative flex min-h-[70vh] flex-col items-center justify-center">
        <Image src={IMAGES.reservation} alt="Reservation" fill className="object-cover" style={{ opacity: 0.55 }} />
        <div className="overlay-dark absolute inset-0" />
        <div className="relative z-10 w-full px-4 text-center md:px-8">
          <h1 className="font-serif text-5xl text-white md:text-6xl">Reservation</h1>
          <div className="mt-10">
            <InlineReservationForm />
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="mb-12 text-center">
            <h2 className="font-serif text-3xl text-foreground md:text-4xl">Fill Out The Reservation Form</h2>
            <p className="mx-auto mt-4 max-w-xl text-sm text-muted">
              Book your table at {SITE.fullName}. Perfect for dine-in, parties,
              and special celebrations on our terrace.
            </p>
          </div>
          <ReservationForm />
        </div>
      </section>
    </>
  );
}
