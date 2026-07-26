import Link from "next/link";
import type { Metadata } from "next";
import { MapPin, ArrowRight } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { PostType } from "@/app/generated/prisma/enums";

export const metadata: Metadata = {
  title: "Opportunity Board | Find Jobs & Local Opportunities",
  description:
    "Find local jobs, services, and people looking for work. Browse verified opportunities near you.",

  openGraph: {
    title: "Opportunity Board | Find Jobs & Local Opportunities",
    description:
      "A local platform connecting people who need work with people offering opportunities.",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Opportunity Board | Find Jobs & Local Opportunities",
    description: "Find jobs and local opportunities near you.",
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
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-5">
          <Link href="/" className="text-lg font-bold sm:text-xl">
            Opportunity Board
          </Link>

          <Link
            href="/admin/login"
            className="rounded-lg border border-stone-300 px-3 py-2 text-xs font-semibold sm:px-4 sm:text-sm hover:bg-stone-100"
          >
            Admin
          </Link>
        </div>
      </header>

      <section className="bg-white border-b border-stone-200">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-5 sm:py-20">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 sm:text-sm">
            Local opportunity platform
          </p>

          <h1 className="mt-4 text-3xl font-bold leading-tight sm:max-w-3xl sm:text-6xl">
            Find work. Find the right people.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-stone-600 sm:text-lg">
            Discover local jobs and connect with people offering skills and
            services.
          </p>
        </div>
      </section>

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

              <option value="SEEKING_WORK">People looking for work</option>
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

      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-5">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-stone-500">
              Latest
            </p>

            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
              Open opportunities
            </h2>
          </div>

          <p className="hidden text-sm text-stone-500 sm:block">
            {posts.length} available
          </p>
        </div>

        {posts.length === 0 ? (
          <div className="mt-8 rounded-xl border border-dashed bg-white p-8 text-center">
            <h3 className="font-bold text-lg">No opportunities found</h3>

            <p className="mt-2 text-sm text-stone-600">Try another search.</p>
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
                  {post.type === "JOB" ? "Job Available" : "Looking for Work"}
                </span>

                <h3 className="mt-5 text-lg font-bold leading-6">
                  {post.title}
                </h3>

                <div className="mt-3 flex gap-2 text-sm text-stone-500">
                  <MapPin className="h-4 w-4" />

                  {post.location}
                </div>

                <p className="mt-4 line-clamp-3 text-sm leading-6 text-stone-600">
                  {post.description}
                </p>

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
"
                >
                  View details
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>

      <footer className="border-t bg-white">
        <div className="mx-auto max-w-6xl px-5 py-6 text-sm text-stone-500">
          Locally managed. Publicly visible.
        </div>
        ›
      </footer>
    </main>
  );
}
