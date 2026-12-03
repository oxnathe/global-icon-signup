import { useEffect, useState } from "react";
import { ArrowRight, CalendarDays, X } from "lucide-react";
import { Link } from "react-router-dom";

import blogPosts from "../data/blogPosts";

function Blog() {
  const [selectedPost, setSelectedPost] = useState(null);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (selectedPost) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedPost]);

  // Close modal with Escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSelectedPost(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <>
      <main className="bg-[#f7f7f7]">
        {/* ================================
            BLOG HERO
        ================================= */}
        <section
          className="relative overflow-hidden bg-[#080808] py-24 text-white md:py-32 bg-[position:center_50%] md:bg-[position:center_20%]"
          style={{
            backgroundImage: "linear-gradient(to right, rgba(8,8,8,0.86), rgba(8,8,8,0.55)), url('/images/hero/white.jpeg')",
            backgroundSize: "cover",

          }}
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="max-w-4xl">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#F29925]">
                GlobalIcon Realtor Journal
              </p>

              <h1 className="mt-4 font-oswald text-6xl uppercase leading-[0.88] md:text-8xl">
                Insights
                <br />
                <span className="text-[#F29925]">that move.</span>
              </h1>

              <p className="mt-7 max-w-2xl text-sm leading-7 text-white/60 md:text-base">
                Explore real estate insights, property investment ideas, market
                updates and practical knowledge to help you make better
                property decisions.
              </p>
            </div>
          </div>
        </section>

        {/* ================================
            BLOG POSTS
        ================================= */}
        <section className="py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            {/* SECTION HEADING */}
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#F29925]">
                  Latest Articles
                </p>

                <h2 className="mt-3 font-oswald text-4xl uppercase leading-none text-neutral-950 md:text-5xl">
                  Property.
                  <br />
                  Knowledge.
                </h2>
              </div>

              <p className="max-w-md text-sm leading-6 text-neutral-500">
                Stay informed with useful ideas and insights from the world of
                real estate.
              </p>
            </div>

            {/* BLOG GRID */}
            <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {blogPosts.map((post) => (
                <article
                  key={post.id}
                  className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  {/* ================================
                      BLOG IMAGE
                  ================================= */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#071522]">
                    {/* BLOG IMAGE */}
                    <img
                      src={post.image}
                      alt={post.title}
                      className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      onError={(event) => {
                        event.currentTarget.style.display = "none";
                      }}
                    />

                    {/* DARK OVERLAY */}
                    <div className="absolute inset-0 z-10 bg-black/25" />

                    {/* ================================
                        GlobalIcon Realtor LOGO
                    ================================= */}
                    <div className="absolute left-5 top-5 z-20">
                      <img
                        src="/logo.png"
                        alt="GlobalIcon Realtor"
                        className="block h-auto w-32 object-contain drop-shadow-2xl"
                      />
                    </div>

                    {/* CATEGORY */}
                    <div className="absolute bottom-4 left-4 z-20 rounded-full bg-[#F29925] px-3 py-2 text-[9px] font-bold uppercase tracking-[0.15em] text-black">
                      {post.category}
                    </div>
                  </div>

                  {/* ================================
                      BLOG CONTENT
                  ================================= */}
                  <div className="p-6">
                    {/* DATE */}
                    <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-neutral-400">
                      <CalendarDays size={13} />
                      {post.date}
                    </div>

                    {/* TITLE */}
                    <h3 className="mt-4 font-montserrat text-xl font-bold leading-tight text-neutral-950 transition group-hover:text-[#F29925]">
                      {post.title}
                    </h3>

                    {/* EXCERPT */}
                    <p className="mt-4 text-sm leading-6 text-neutral-500">
                      {post.excerpt}
                    </p>

                    {/* READ ARTICLE */}
                    <button
                      type="button"
                      onClick={() => setSelectedPost(post)}
                      className="group/link mt-6 inline-flex items-center gap-2 font-oswald text-[10px] font-bold uppercase tracking-[0.12em] text-neutral-900 transition hover:text-[#F29925]"
                    >
                      Read Article

                      <ArrowRight
                        size={15}
                        className="transition-transform group-hover/link:translate-x-1"
                      />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================================
            CTA
        ================================= */}
        <section className="bg-[#071522] py-20 text-white md:py-24">
          <div className="mx-auto max-w-5xl px-5 text-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#F29925]">
              Stay Informed
            </p>

            <h2 className="mt-4 font-oswald text-4xl uppercase leading-none md:text-6xl">
              Discover more.
              <br />
              <span className="text-[#F29925]">Own better.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/60">
              From property opportunities to market insights, we are here to
              help you navigate real estate with greater confidence.
            </p>

            <Link
              to="/properties"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#F29925] px-7 py-4 font-oswald text-xs font-bold uppercase tracking-[0.1em] text-black transition hover:bg-white"
            >
              Explore Properties
              <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </main>

      {/* ==========================================
          ARTICLE MODAL
      =========================================== */}
      {selectedPost && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm md:p-8"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedPost(null);
            }
          }}
        >
          <article className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
            {/* ==================================
                MODAL HEADER IMAGE
            =================================== */}
            <div className="relative h-52 shrink-0 overflow-hidden bg-[#071522] sm:h-64 md:h-80">
              {/* ARTICLE IMAGE */}
              <img
                src={selectedPost.image}
                alt={selectedPost.title}
                className="absolute inset-0 h-full w-full object-cover"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />

              {/* DARK GRADIENT */}
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/85 via-black/30 to-black/10" />

              {/* ==================================
                  GlobalIcon Realtor LOGO
              =================================== */}
              <div className="absolute left-5 top-5 z-20 md:left-8 md:top-7">
                <img
                  src="/logo.png"
                  alt="GlobalIcon Realtor"
                  className="block h-auto w-36 object-contain drop-shadow-2xl md:w-44"
                />
              </div>

              {/* ==================================
                  ARTICLE TITLE
              =================================== */}
              <div className="absolute bottom-5 left-5 right-5 z-20 md:bottom-7 md:left-8 md:right-8">
                {/* CATEGORY */}
                <span className="inline-flex rounded-full bg-[#F29925] px-3 py-2 text-[9px] font-bold uppercase tracking-[0.15em] text-black">
                  {selectedPost.category}
                </span>

                {/* TITLE */}
                <h2 className="mt-3 max-w-3xl font-oswald text-3xl uppercase leading-tight text-white md:text-5xl">
                  {selectedPost.title}
                </h2>
              </div>

              {/* CLOSE BUTTON */}
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                className="absolute right-4 top-4 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md transition hover:bg-[#F29925] hover:text-black"
                aria-label="Close article"
              >
                <X size={20} />
              </button>
            </div>

            {/* ==================================
                ARTICLE CONTENT
            =================================== */}
            <div className="overflow-y-auto">
              <div className="mx-auto max-w-3xl px-6 py-8 md:px-10 md:py-10">
                {/* ARTICLE META */}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-neutral-200 pb-6 text-[10px] font-semibold uppercase tracking-[0.12em] text-neutral-400">
                  <span className="flex items-center gap-2">
                    <CalendarDays size={13} />
                    {selectedPost.date}
                  </span>

                  <span>By {selectedPost.author}</span>
                </div>

                {/* ARTICLE BODY */}
                <div className="mt-8 whitespace-pre-line font-poppins text-sm leading-8 text-neutral-600 md:text-base md:leading-9">
                  {selectedPost.content}
                </div>

                {/* CLOSE ARTICLE */}
                <div className="mt-10 border-t border-neutral-200 pt-7">
                  <button
                    type="button"
                    onClick={() => setSelectedPost(null)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#071522] px-6 py-3 font-oswald text-[10px] font-bold uppercase tracking-[0.12em] text-white transition hover:bg-[#F29925] hover:text-black"
                  >
                    Close Article
                    <X size={15} />
                  </button>
                </div>
              </div>
            </div>
          </article>
        </div>
      )}
    </>
  );
}

export default Blog;