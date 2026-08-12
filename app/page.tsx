import Link from "next/link";
import type { Metadata } from "next";
import { MapPin, ArrowRight } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { PostType } from "@/app/generated/prisma/enums";

export const metadata: Metadata = {
  title: "Dastgeer | Ek Haath Madad Ka, Ek Kadam Behtar Kal Ki Aur",

  description:
    "Dastgeer is a community-focused platform by Al-Soharward Welfare Trust connecting people with jobs, services, opportunities and useful community information.",

  openGraph: {
    title: "Dastgeer | Ek Haath Madad Ka, Ek Kadam Behtar Kal Ki Aur",
    description:
      "A community platform connecting people with jobs, services and useful opportunities.",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Dastgeer | Ek Haath Madad Ka, Ek Kadam Behtar Kal Ki Aur",
    description:
      "Find jobs, services and useful opportunities through Dastgeer.",
  },
};

type PageProps = {
  searchParams: Promise<{
    search?: string;
    type?: string;
    location?: string;
  }>;
};

export default async function Home({ searchParams }: PageProps) {
  const params = await searchParams;

  const search = params.search || "";
  const type = params.type || "";
  const location = params.location || "";

  const posts = await prisma.post.findMany({
    where: {
      status: "OPEN",

      ...(search && {
        OR: [
          {
            title: {
              contains: search,
              mode: "insensitive",
            },
          },
          {
            description: {
              contains: search,
              mode: "insensitive",
            },
          },
          {
            location: {
              contains: search,
              mode: "insensitive",
            },
          },
        ],
      }),

      ...(type && {
        type: type as PostType,
      }),

      ...(location && {
        location: {
          contains: location,
          mode: "insensitive",
        },
      }),
    },

    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      {/* HEADER */}
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-5">
          <Link href="/" className="flex items-center gap-3">
            <img
              src="/dastgeer-logo.png"
              alt="Dastgeer"
              className="h-12 w-auto object-contain"
            />

            <div className="hidden sm:block">
              <p className="text-lg font-bold leading-none text-emerald-900">
                Dastgeer
              </p>

              <p className="mt-1 text-[10px] font-semibold uppercase tracking-wide text-stone-500">
                Al-Soharward Welfare Trust
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-2">
            <Link
              href="/about"
              className="rounded-lg px-3 py-2 text-sm font-semibold text-stone-700 hover:bg-stone-100"
            >
              About Us
            </Link>

            <Link
              href="/admin/login"
              className="rounded-lg border border-stone-300 px-3 py-2 text-xs font-semibold sm:px-4 sm:text-sm hover:bg-stone-100"
            >
              Admin
            </Link>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="border-b border-stone-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-5 sm:py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700 sm:text-sm">
              Dastgeer • Al-Soharward Welfare Trust
            </p>

            <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-6xl">
              Ek Haath Madad Ka,
              <br />
              Ek Kadam Behtar Kal Ki Aur
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-stone-600 sm:text-lg">
              A community-focused platform connecting people with jobs,
              services, opportunities and useful information.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href="#opportunities"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-700 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800"
              >
                Explore Opportunities
                <ArrowRight className="h-4 w-4" />
              </a>

              <Link
                href="/about"
                className="inline-flex items-center justify-center rounded-lg border border-stone-300 px-5 py-3 text-sm font-semibold text-stone-700 hover:bg-stone-100"
              >
                Learn About Dastgeer
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SEARCH */}
      <section className="mx-auto max-w-6xl px-4 py-6 sm:px-5">
        <form
          className="
            rounded-2xl
            border
            border-stone-200
            bg-white
            p-4
            shadow-sm
            sm:p-6
          "
        >
          <div className="grid gap-3 sm:grid-cols-3">
            <input
              name="search"
              defaultValue={search}
              placeholder="Search jobs or skills..."
              className="
                rounded-lg
                border
                border-stone-300
                px-3
                py-3
                text-sm
                outline-none
                focus:border-emerald-600
              "
            />

            <select
              name="type"
              defaultValue={type}
              className="
                rounded-lg
                border
                border-stone-300
                px-3
                py-3
                text-sm
                outline-none
                focus:border-emerald-600
              "
            >
              <option value="">All opportunities</option>

              <option value="JOB">Jobs</option>

              <option value="SEEKING_WORK">People Looking for Work</option>
            </select>

            <input
              name="location"
              defaultValue={location}
              placeholder="Location"
              className="
                rounded-lg
                border
                border-stone-300
                px-3
                py-3
                text-sm
                outline-none
                focus:border-emerald-600
              "
            />
          </div>

          <div className="mt-4 flex gap-3">
            <button
              type="submit"
              className="
                flex-1
                rounded-lg
                bg-emerald-700
                py-3
                text-sm
                font-semibold
                text-white
                hover:bg-emerald-800
              "
            >
              Search
            </button>

            <Link
              href="/"
              className="
                rounded-lg
                border
                border-stone-300
                px-5
                py-3
                text-sm
                font-semibold
                text-stone-700
                hover:bg-stone-100
              "
            >
              Clear
            </Link>
          </div>
        </form>
      </section>

      {/* OPPORTUNITIES */}
      <section
        id="opportunities"
        className="mx-auto max-w-6xl px-4 pb-12 sm:px-5"
      >
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-stone-500">
              Community Opportunities
            </p>

            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
              Latest Opportunities
            </h2>
          </div>

          <p className="hidden text-sm text-stone-500 sm:block">
            {posts.length} available
          </p>
        </div>

        {posts.length === 0 ? (
          <div className="mt-8 rounded-xl border border-dashed bg-white p-8 text-center">
            <h3 className="text-lg font-bold">No opportunities found</h3>

            <p className="mt-2 text-sm text-stone-600">
              Try another search or location.
            </p>
          </div>
        ) : (
          <div
            className="
              mt-8
              grid
              gap-4
              sm:grid-cols-2
              lg:grid-cols-3
            "
          >
            {posts.map((post) => (
              <article
                key={post.id}
                className="
                  rounded-2xl
                  border
                  border-stone-200
                  bg-white
                  p-5
                  shadow-sm
                  transition
                  hover:shadow-md
                "
              >
                {/* TYPE */}
                <span
                  className={`
                    rounded-full
                    px-3
                    py-1
                    text-xs
                    font-bold
                    ${
                      post.type === "JOB"
                        ? "bg-blue-50 text-blue-700"
                        : "bg-emerald-50 text-emerald-700"
                    }
                  `}
                >
                  {post.type === "JOB" ? "Job Opportunity" : "Looking for Work"}
                </span>

                {/* TITLE */}
                <h3 className="mt-5 text-lg font-bold leading-6">
                  {post.title}
                </h3>

                {/* LOCATION */}
                <div className="mt-3 flex gap-2 text-sm text-stone-500">
                  <MapPin className="h-4 w-4 shrink-0" />

                  <span>{post.location}</span>
                </div>

                {/* DESCRIPTION */}
                <p className="mt-4 line-clamp-3 text-sm leading-6 text-stone-600">
                  {post.description}
                </p>

                {/* DETAILS */}
                <Link
                  href={`/posts/${post.id}`}
                  className="
                    mt-5
                    inline-flex
                    items-center
                    gap-2
                    text-sm
                    font-bold
                    text-emerald-700
                    hover:text-emerald-800
                  "
                >
                  View Details
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* ABOUT STRIP */}
      <section className="border-y border-stone-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-5 sm:py-16">
          <div className="grid gap-8 sm:grid-cols-3 sm:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">
                About Dastgeer
              </p>

              <h2 className="mt-2 text-2xl font-bold">
                Connecting people, opportunities and support.
              </h2>
            </div>

            <div className="sm:col-span-2">
              <p className="leading-7 text-stone-600">
                Dastgeer is a community-focused initiative of
                <span className="font-semibold text-stone-900">
                  {" "}
                  Al-Soharward Welfare Trust
                </span>
                . Our aim is to create a simple and useful platform where people
                can discover opportunities, share useful information and support
                one another.
              </p>

              <Link
                href="/about"
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-emerald-700"
              >
                Read more about Dastgeer
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-emerald-950 text-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-5">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              <img
                src="/dastgeer-logo.png"
                alt="Dastgeer"
                className="h-14 w-auto rounded-lg bg-white object-contain p-1"
              />

              <div>
                <h3 className="text-xl font-bold">Dastgeer</h3>

                <p className="mt-1 text-sm text-emerald-100">
                  Ek Haath Madad Ka,
                  <br />
                  Ek Kadam Behtar Kal Ki Aur
                </p>

                <p className="mt-3 text-xs text-emerald-200">
                  An initiative of Al-Soharward Welfare Trust
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3 text-sm">
              <Link href="/" className="text-emerald-100 hover:text-white">
                Home
              </Link>

              <Link href="/about" className="text-emerald-100 hover:text-white">
                About Us
              </Link>

              <Link
                href="/admin/login"
                className="text-emerald-100 hover:text-white"
              >
                Admin
              </Link>
            </div>
          </div>

          <div className="mt-8 border-t border-emerald-800 pt-5 text-xs text-emerald-200">
            © {new Date().getFullYear()} Dastgeer. An initiative of Al-Soharward
            Welfare Trust. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
