import PageHero from "@/components/ui/PageHero";
import ContactForm from "@/components/forms/ContactForm";
import { SITE } from "@/lib/constants";
import { IMAGES } from "@/lib/images";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { HOURS } from "@/lib/constants";

export const metadata = {
  title: `Contact Us | ${SITE.fullName}`,
};

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact" image={IMAGES.pageHero} />

      {/* Contact Details + Form */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="mb-12 text-center">
            <h2 className="font-serif text-3xl md:text-4xl text-foreground">
              Get In Touch
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm text-muted">
              Have a question or want to plan an event? Reach out to us and our
              team will get back to you shortly.
            </p>
          </div>

          <div className="grid gap-12 lg:grid-cols-3">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="flex gap-4">
                <MapPin className="mt-1 shrink-0 text-accent" size={20} />
                <div>
                  <h4 className="text-foreground/90">Address</h4>
                  <p className="mt-1 text-sm text-muted">{SITE.address}</p>
                  <a
                    href="https://maps.app.goo.gl/khumari-indirapuram"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-block text-xs text-accent hover:underline"
                  >
                    Get Directions →
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <Phone className="mt-1 shrink-0 text-accent" size={20} />
                <div>
                  <h4 className="text-foreground/90">Phone / WhatsApp</h4>
                  <a
                    href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                    className="mt-1 block text-sm text-muted hover:text-accent transition-colors"
                  >
                    {SITE.phone}
                  </a>
                  <a
                    href={`https://wa.me/${SITE.whatsapp}?text=Hi%2C%20I%20would%20like%20to%20make%20a%20reservation%20at%20Khumari.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 text-xs text-green-500 hover:underline"
                  >
                    Chat on WhatsApp →
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <Mail className="mt-1 shrink-0 text-accent" size={20} />
                <div>
                  <h4 className="text-foreground/90">Email</h4>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="mt-1 text-sm text-muted hover:text-accent transition-colors"
                  >
                    {SITE.email}
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <Clock className="mt-1 shrink-0 text-accent" size={20} />
                <div>
                  <h4 className="text-foreground/90">Opening Hours</h4>
                  <ul className="mt-1 space-y-1">
                    {HOURS.map((h) => (
                      <li key={h.day} className="text-sm text-muted">
                        <span className="text-foreground/70">{h.day}:</span>{" "}
                        {h.time}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps */}
      <section className="border-t border-border">
        <div className="container-custom px-4 py-10 md:px-8">
          <h3 className="mb-6 text-center font-serif text-2xl text-foreground">
            Find Us Here
          </h3>
          <div className="overflow-hidden rounded-sm border border-border">
            <iframe
              title="Khumari Terrace Bar & Lounge Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.764!2d77.3752269!3d28.6468219!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce5b9a25c29e5%3A0xf1c8f0dc43f2e98!2sKhumari%2C%203rd%20Floor%2C%20J9WG%2BR23%20Eros%20Market%20Place%2C%20Niti%20Khand%203%2C%20Indirapuram%2C%20Ghaziabad%2C%20Uttar%20Pradesh%20201010!5e0!3m2!1sen!2sin!4v1693000000000!5m2!1sen!2sin"
              width="100%"
              height="420"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
