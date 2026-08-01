import { ContactForm } from "@/components/forms/contact-form";

export function ContactSection() {
  return (
    <section id="contact" className="border-b border-rule px-6 py-24 sm:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <h2 className="font-sans text-4xl font-semibold uppercase leading-tight sm:text-5xl">
          Let&apos;s discuss
          <br />
          accurate financial
          <br />
          operations.
        </h2>
        <ContactForm />
      </div>
    </section>
  );
}
