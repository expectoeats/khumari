import PageHero from "@/components/ui/PageHero";
import ContactForm from "@/components/forms/ContactForm";
import { SITE } from "@/lib/constants";
import { IMAGES } from "@/lib/images";
import { MapPin, Phone, Mail } from "lucide-react";

export const metadata = {
  title: `Contact Us | ${SITE.fullName}`,
};

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact" image={IMAGES.pageHero} />
      <section className="section-padding">
        <div className="container-custom">
          <div className="mb-12 text-center">
            <h2 className="font-sans text-3xl md:text-4xl text-foreground">Get In Touch</h2>
            <p className="mx-auto mt-4 max-w-xl text-sm text-muted">
              Have a question or want to plan an event? Reach out to us and our
              team will get back to you shortly.
            </p>
          </div>
          <div className="grid gap-12 lg:grid-cols-3">
            <div className="space-y-6">
              <div className="flex gap-4">
                <MapPin className="mt-1 shrink-0 text-accent" size={20} />
                <div>
                  <h4 className="font-semibold text-foreground/90">Address</h4>
                  <p className="mt-1 text-sm text-muted">{SITE.address}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Phone className="mt-1 shrink-0 text-accent" size={20} />
                <div>
                  <h4 className="font-semibold text-foreground/90">Phone</h4>
                  <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="mt-1 text-sm text-muted hover:text-accent transition-colors">
                    {SITE.phone}
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <Mail className="mt-1 shrink-0 text-accent" size={20} />
                <div>
                  <h4 className="font-semibold text-foreground/90">Email</h4>
                  <a href={`mailto:${SITE.email}`} className="mt-1 text-sm text-muted hover:text-accent transition-colors">
                    {SITE.email}
                  </a>
                </div>
              </div>
            </div>
            <div className="lg:col-span-2">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
