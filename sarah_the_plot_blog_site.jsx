import React from "react";
import { BookOpen, Compass, Feather, GraduationCap, Heart, Moon, Shell, Sparkles } from "lucide-react";

const posts = [
  {
    title: "A Small Map of Becoming",
    category: "Travel",
    date: "Week 01",
    excerpt:
      "On finding meaning in airports, old streets, new cities, and the version of myself that wakes up somewhere unfamiliar.",
    icon: Compass,
  },
  {
    title: "Notes from a Life in Motion",
    category: "Memories",
    date: "Week 02",
    excerpt:
      "A tender archive of people, places, conversations, and the little moments that quietly become mythology.",
    icon: Heart,
  },
  {
    title: "The Books That Raised Me Twice",
    category: "Books",
    date: "Week 03",
    excerpt:
      "Reading as return, escape, education, and a way of learning how other souls survive the plot.",
    icon: BookOpen,
  },
  {
    title: "Academic Wonderings at Midnight",
    category: "Academic Pondering",
    date: "Week 04",
    excerpt:
      "Physics, philosophy, galaxies, methods, mistakes, and the strange joy of trying to understand anything at all.",
    icon: GraduationCap,
  },
  {
    title: "Theology of the Ordinary",
    category: "Theology",
    date: "Week 05",
    excerpt:
      "Faith in the quiet routines: prayer, patience, awe, mercy, and the sacredness hidden inside daily life.",
    icon: Moon,
  },
];

const categories = ["Travel", "Memories", "Books", "Academic Pondering", "Theology"];

function ShellBorder() {
  return (
    <aside className="fixed left-0 top-0 hidden h-full w-20 flex-col items-center gap-5 overflow-hidden border-r border-blue-900/20 bg-[#f8eab6] py-6 md:flex">
      {Array.from({ length: 12 }).map((_, i) => (
        <div key={i} className="relative h-10 w-10 opacity-80">
          <Shell className="h-10 w-10 rotate-[-18deg] stroke-[#0b2a55] stroke-[1.6]" />
          <span className="absolute -bottom-1 left-1/2 h-1 w-8 -translate-x-1/2 rounded-full bg-[#0b2a55]/10" />
        </div>
      ))}
    </aside>
  );
}

export default function SarahAndThePlotBlog() {
  return (
    <main className="min-h-screen bg-[#fff2bf] text-[#0b2a55] md:pl-20">
      <ShellBorder />

      <section className="mx-auto max-w-6xl px-6 py-8 md:px-10 lg:px-14">
        <nav className="mb-12 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#0b2a55] bg-[#fff7d6] shadow-sm">
              <span className="text-2xl">〰</span>
            </div>
            <div>
              <p className="font-serif text-xl font-semibold tracking-wide">Sarah &amp; The Plot</p>
              <p className="text-xs uppercase tracking-[0.28em] text-[#0b2a55]/70">weekly field notes</p>
            </div>
          </div>
          <button className="rounded-full border border-[#0b2a55] px-5 py-2 text-sm font-medium transition hover:bg-[#0b2a55] hover:text-[#fff2bf]">
            Start Reading
          </button>
        </nav>

        <header className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#0b2a55]/20 bg-white/35 px-4 py-2 text-sm">
              <Sparkles className="h-4 w-4" />
              adventure, memory, books, study, and faith
            </div>
            <h1 className="max-w-3xl font-serif text-5xl leading-[0.95] tracking-tight md:text-7xl">
              A life of wonder, written one plot twist at a time.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#0b2a55]/80">
              Welcome to <span className="font-semibold">Sarah &amp; The Plot</span>, a weekly blog about living toward adventure and holistic knowledge — through travel, memories, books, academic pondering, and theology.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {categories.map((category) => (
                <span key={category} className="rounded-full bg-white/45 px-4 py-2 text-sm shadow-sm ring-1 ring-[#0b2a55]/10">
                  {category}
                </span>
              ))}
            </div>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-md rounded-full border-[10px] border-[#0b2a55] bg-[#ffe69a] p-6 shadow-2xl shadow-[#0b2a55]/10">
            <div className="absolute inset-4 rounded-full border border-[#0b2a55]/40" />
            <div className="relative flex h-full flex-col items-center justify-center overflow-hidden rounded-full bg-[#ffe7a6] text-center">
              <p className="z-10 font-serif text-5xl font-semibold leading-none">Sarah</p>
              <p className="z-10 my-1 font-serif text-3xl">&amp;</p>
              <p className="z-10 font-serif text-5xl font-semibold leading-none">The Plot</p>
              <div className="absolute bottom-0 h-32 w-full bg-[#0b5fa5]">
                <div className="absolute -top-10 left-[-10%] h-24 w-64 rounded-[50%] border-[16px] border-white bg-transparent" />
                <div className="absolute -top-16 right-[-5%] h-32 w-40 rounded-full border-[18px] border-white bg-transparent" />
                <div className="absolute left-10 top-8 h-4 w-56 rotate-[-18deg] rounded-full bg-[#1d86c8]" />
                <div className="absolute bottom-8 right-10 h-4 w-44 rotate-[-24deg] rounded-full bg-[#1d86c8]" />
              </div>
            </div>
          </div>
        </header>

        <section className="mt-20">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-[#0b2a55]/60">latest entries</p>
              <h2 className="mt-2 font-serif text-4xl">Weekly Posts</h2>
            </div>
            <Feather className="hidden h-10 w-10 md:block" />
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => {
              const Icon = post.icon;
              return (
                <article key={post.title} className="group rounded-[2rem] border border-[#0b2a55]/15 bg-white/45 p-6 shadow-sm transition hover:-translate-y-1 hover:bg-white/65 hover:shadow-xl hover:shadow-[#0b2a55]/10">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="rounded-full bg-[#0b2a55] px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#fff2bf]">
                      {post.category}
                    </span>
                    <Icon className="h-6 w-6 opacity-75" />
                  </div>
                  <p className="mb-3 text-sm text-[#0b2a55]/60">{post.date}</p>
                  <h3 className="font-serif text-2xl leading-tight">{post.title}</h3>
                  <p className="mt-4 leading-7 text-[#0b2a55]/75">{post.excerpt}</p>
                  <button className="mt-6 text-sm font-semibold underline decoration-[#0b2a55]/30 underline-offset-4 group-hover:decoration-[#0b2a55]">
                    Read the entry
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        <section className="mt-20 rounded-[2.5rem] border border-[#0b2a55]/15 bg-[#0b2a55] p-8 text-[#fff2bf] md:p-12">
          <p className="text-sm uppercase tracking-[0.3em] opacity-70">about the blog</p>
          <h2 className="mt-3 max-w-3xl font-serif text-4xl leading-tight md:text-5xl">
            An archive for the curious, the faithful, the studying, the wandering, and the becoming.
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-8 opacity-85">
            This is where weekly reflections gather: journeys across places, memories worth keeping, books that rearrange the mind, academic questions that refuse to leave, and theological thoughts that make ordinary life feel luminous.
          </p>
        </section>

        <footer className="py-10 text-center text-sm text-[#0b2a55]/65">
          © 2026 Sarah &amp; The Plot. Written weekly, with wonder.
        </footer>
      </section>
    </main>
  );
}
