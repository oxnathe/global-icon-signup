import { Link } from "react-router-dom";

import { Phone, Mail, MapPin } from "lucide-react";

import { SocialIcon } from "react-social-icons";

function Footer() {
  const handlePageTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const instagramGroupUrl =
    "https://www.instagram.com/globaliconrealtorsgroup?stkn=YTJ3b2g4dmpnd2Fl";

  const instagramUrl =
    "https://www.instagram.com/globaliconrealtor?stkn=MXdzMGl1NGp0Ym00dg==";

  const emailUrl = "mailto:globaliconrealtorsgroup@gmail.com";

  const youtubeUrl = "https://www.youtube.com/@globaliconrealtor";

  return (
    <footer className="bg-[#080808] text-white">
      <div className="mx-auto max-w-7xl px-5 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* BRAND */}
          <div className="lg:col-span-2">
            <Link
              to="/"
              onClick={handlePageTop}
              className="inline-block"
            >
              <span className="font-oswald text-3xl font-semibold uppercase tracking-tight">
                GlobalIcon Realtor
                <span className="text-[#F29925]"> Realtors</span>
              </span>
            </Link>

            <p className="mt-5 max-w-md text-sm leading-7 text-white/45">
              A real estate company focused on helping clients discover,
              acquire and explore exceptional property opportunities.
            </p>

            {/* SOCIAL LINKS */}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              {/* Instagram - Group */}
              <a
                href={instagramGroupUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GlobalIcon Realtor Group on Instagram"
                title="Instagram"
                className="transition hover:scale-105"
              >
                <SocialIcon
                  url={instagramGroupUrl}
                  bgColor="#E4405F"
                  fgColor="#ffffff"
                  style={{
                    width: 32,
                    height: 32,
                  }}
                />
              </a>

              {/* Instagram - Main */}
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GlobalIcon Realtor Realtor on Instagram"
                title="Instagram"
                className="transition hover:scale-105"
              >
                <SocialIcon
                  url={instagramUrl}
                  bgColor="#E4405F"
                  fgColor="#ffffff"
                  style={{
                    width: 32,
                    height: 32,
                  }}
                />
              </a>

              {/* YouTube */}
              <a
                href={youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GlobalIcon Realtor Realtor on YouTube"
                title="YouTube"
                className="transition hover:scale-105"
              >
                <SocialIcon
                  url={youtubeUrl}
                  bgColor="#FF0000"
                  fgColor="#ffffff"
                  style={{
                    width: 32,
                    height: 32,
                  }}
                />
              </a>

              {/* Email */}
              <a
                href={emailUrl}
                aria-label="Email GlobalIcon Realtor"
                title="Email"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F29925] transition hover:scale-105 hover:bg-white"
              >
                <Mail
                  size={17}
                  className="text-black"
                />
              </a>
            </div>

            {/* SOCIAL / CONTACT TEXT */}
            <div className="mt-4 flex flex-col gap-2 text-xs text-white/45">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-[#F29925]"
              >
                @globaliconrealtor
              </a>

              <a
                href={instagramGroupUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-[#F29925]"
              >
                @globaliconrealtorsgroup
              </a>

              <a
                href={emailUrl}
                className="transition hover:text-[#F29925]"
              >
                globaliconrealtorsgroup@gmail.com
              </a>
            </div>
          </div>

          {/* NAVIGATION */}
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F29925]">
              Navigation
            </p>

            <div className="mt-5 flex flex-col gap-3">
              <Link
                to="/"
                onClick={handlePageTop}
                className="text-sm text-white/55 transition hover:text-white"
              >
                Home
              </Link>

              <Link
                to="/properties"
                onClick={handlePageTop}
                className="text-sm text-white/55 transition hover:text-white"
              >
                Properties
              </Link>

              <Link
                to="/about"
                onClick={handlePageTop}
                className="text-sm text-white/55 transition hover:text-white"
              >
                About
              </Link>

              <Link
                to="/contact"
                onClick={handlePageTop}
                className="text-sm text-white/55 transition hover:text-white"
              >
                Contact
              </Link>

              <Link
                to="/register"
                onClick={handlePageTop}
                className="text-sm text-white/55 transition hover:text-white"
              >
                Become a Realtor
              </Link>
            </div>
          </div>

          {/* CONTACT */}
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F29925]">
              Contact
            </p>

            <div className="mt-5 space-y-4">
              <div className="flex gap-3 text-sm text-white/55">
                <MapPin
                  size={17}
                  className="mt-0.5 shrink-0 text-[#F29925]"
                />

                <span>Lagos, Nigeria</span>
              </div>

              <div className="flex gap-3 text-sm text-white/55">
                <Phone
                  size={17}
                  className="mt-0.5 shrink-0 text-[#F29925]"
                />

                <a
                  href="tel:+2347065114147"
                  className="transition hover:text-white"
                >
                  +234 706 511 4147
                </a>
              </div>

              <div className="flex gap-3 text-sm text-white/55">
                <Mail
                  size={17}
                  className="mt-0.5 shrink-0 text-[#F29925]"
                />

                <a
                  href={emailUrl}
                  className="transition hover:text-white"
                >
                  globaliconrealtorsgroup@gmail.com
                </a>
              </div>

              <div className="flex gap-3 text-sm text-white/55">
                <SocialIcon
                  url={youtubeUrl}
                  bgColor="#FF0000"
                  fgColor="#ffffff"
                  style={{
                    width: 20,
                    height: 20,
                  }}
                />

                <a
                  href={youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-white"
                >
                  YouTube
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* COPYRIGHT */}
        <div className="mt-14 border-t border-white/10 pt-6">
          <p className="text-[10px] text-white/30">
            © {new Date().getFullYear()} GlobalIcon Realtor. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;