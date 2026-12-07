import { Mail, MapPin, Phone } from "lucide-react";

function Contact() {
  return (
    <section className="bg-[#080808] text-white">
      {/* CONTACT HERO */}
      <div className="relative isolate overflow-hidden py-24 md:py-32">
        <img
          src="/images/hero/whiteFav.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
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
          <div className="grid gap-5 md:grid-cols-3">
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

            {/* LOCATION */}
            <div className="rounded-2xl border border-neutral-200 bg-white p-7">
              <MapPin className="text-[#F29925]" size={23} />

              <h2 className="mt-8 font-montserrat font-bold">
                Location
              </h2>

              <p className="mt-2 text-sm text-neutral-500">
                Lagos, Nigeria
              </p>
            </div>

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
