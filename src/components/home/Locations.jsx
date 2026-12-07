import { ArrowRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const locationGroups = [
  {
    name: "Island",
    locations: [
      "Victoria Island",
      "Banana Island",
      "Ikoyi",
      "Lekki Phase 1",
      "Lekki Phase 2",
      "Ajah",
      "Epe",
    ],
  },
  {
    name: "Mainland",
    locations: [
      "Ikeja GRA",
      "Magodo",
      "Omole",
      "Yaba",
      "Gbagada",
      "Maryland",
      "Surulere",
    ],
  },
];

function Locations() {
  return (
    <section className="bg-[#090909] py-24 text-white md:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#F29925]">
              Popular Locations
            </p>

            <h2 className="mt-4 font-oswald text-5xl uppercase leading-[0.92] md:text-7xl">
              Explore Lagos
              <br />
              <span className="text-[#F29925]">by location.</span>
            </h2>

            <p className="mt-7 max-w-md text-sm leading-7 text-white/45">
              Explore property opportunities across some of Lagos's most
              sought-after residential and commercial areas.
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2">
            {locationGroups.map((group) => (
              <div key={group.name}>
                <h3 className="mb-4 font-oswald text-2xl uppercase tracking-wide text-[#F29925]">
                  {group.name}
                </h3>

                <div className="border-l border-t border-white/10">
                  {group.locations.map((location) => (
                    <Link
                      key={location}
                      to={`/properties?location=${encodeURIComponent(location)}`}
                      className="group flex min-h-[76px] items-center justify-between gap-3 border-b border-r border-white/10 px-4 py-4 transition hover:bg-white/[0.04] sm:px-5"
                    >
                      <div className="flex items-center gap-3">
                        <MapPin
                          size={16}
                          className="shrink-0 text-[#F29925]"
                        />

                        <span className="font-montserrat text-sm font-bold">
                          {location}
                        </span>
                      </div>

                      <ArrowRight
                        size={17}
                        className="shrink-0 text-white/30 transition group-hover:translate-x-1 group-hover:text-[#F29925]"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Locations;