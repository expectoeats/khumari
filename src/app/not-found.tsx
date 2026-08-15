import Image from "next/image";
import Button from "@/components/ui/Button";
import { IMAGES } from "@/lib/images";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[calc(100vh-108px)] items-center justify-center">
      <Image src={IMAGES.mainCourse} alt="404" fill className="object-cover" style={{ opacity: 0.4 }} />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.70) 0%, rgba(0,0,0,0.60) 50%, rgba(0,0,0,0.78) 100%)",
        }}
      />
      <div className="relative z-10 px-4 text-center">
        <p className="font-serif text-8xl text-accent md:text-9xl">404</p>
        <h1 className="mt-4 font-serif text-2xl text-white md:text-3xl">
          Oops! Page Not Found!
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm text-white/60">
          The page you are looking for might have been removed, had its name
          changed, or is temporarily unavailable.
        </p>
        <div className="mt-8">
          <Button href="/" size="md">Back to Home</Button>
        </div>
      </div>
    </section>
  );
}
