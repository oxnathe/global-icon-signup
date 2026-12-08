import { Mail, MapPin, Phone } from "lucide-react";

function Contact() {
  return (
    <section className="bg-[#080808] text-white">
      {/* CONTACT HERO */}
      <div className="relative isolate overflow-hidden py-24 md:py-32 md:min-h-[600px] lg:min-h-[700px] md:flex md:items-center">
        <img
          src="/images/hero/whiteFav.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center md:object-top"
        />
        <div className="absolute inset-0 -z-10 bg-black/65" />
        <div className="mx-auto max-w-7xl px-5">
          <div className="max-w-3xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#F29925]">
              Contact GlobalIcon Realtor
            </p>

            <h1 className="mt-4 font-oswald text-6xl uppercase leading-[0.88] md:text-8xl">
              Let's talk
              <br />
              <span className="text-[#F29925]">property.</span>
            </h1>

            <p className="mt-7 max-w-xl text-sm leading-7 text-white/60">
              Tell us what you are looking for and our team can help you
              explore available property opportunities.
            </p>
          </div>
        </div>
      </div>

      {/* CONTACT DETAILS */}
      <div className="bg-[#f7f7f7] py-16 text-neutral-950 md:py-20">
        <div className="mx-auto max-w-7xl px-5">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {/* CALL */}
            <a
              href="tel:+2347065114147"
              className="rounded-2xl border border-neutral-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <Phone className="text-[#F29925]" size={23} />

              <h2 className="mt-8 font-montserrat font-bold">
                Call Us
              </h2>

              <p className="mt-2 text-sm text-neutral-500">
                +234 706 511 4147
              </p>
            </a>

            {/* LEKKI PHASE 1 OFFICE */}
            <a
              href="https://www.google.com/maps/search/?api=1&query=16A%20Aliu%20Animashaun%20Avenue%2C%20Lekki%20Phase%201%2C%20Lagos%2C%20Nigeria"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-neutral-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <MapPin className="text-[#F29925]" size={23} />

              <h2 className="mt-8 font-montserrat font-bold">
                Lekki Phase 1 Office
              </h2>

              <p className="mt-2 text-sm leading-6 text-neutral-500">
                16A Aliu Animashaun Avenue, Lekki Phase 1, Lagos.
              </p>
            </a>
            {/* AJAH OFFICE */}
            <a
              href="https://www.google.com/maps/search/?api=1&query=Benedict%20Nwachukwu%20Avenue%2C%20Ogombo%20Road%2C%20Ajah%2C%20Lagos%2C%20Nigeria"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-neutral-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <MapPin className="text-[#F29925]" size={23} />

              <h2 className="mt-8 font-montserrat font-bold">
                Ajah Office
              </h2>

              <p className="mt-2 text-sm leading-6 text-neutral-500">
                Benedict Nwachukwu Avenue, Ogombo Road, Ajah, Lagos.
              </p>
            </a>

            {/* EMAIL */}
            <a
              href="mailto:globaliconrealtorsgroup@gmail.com"
              className="rounded-2xl border border-neutral-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <Mail className="text-[#F29925]" size={23} />

              <h2 className="mt-8 font-montserrat font-bold">
                Enquiries
              </h2>

              <p className="mt-2 text-sm text-neutral-500">
                globaliconrealtorsgroup@gmail.com
              </p>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
