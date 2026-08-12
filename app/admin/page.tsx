import Link from "next/link";
import { redirect } from "next/navigation";
import { deleteAdminSession, isAdmin } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";
import {
  BriefcaseBusiness,
  Users,
  Plus,
  ExternalLink,
  LogOut,
  Search,
} from "lucide-react";

export const metadata = {
  title: "Admin Dashboard | Opportunity Board",
  robots: {
    index: false,
    follow: false,
  },
};

type PageProps = {
  searchParams: Promise<{
    search?: string;
    page?: string;
  }>;
};

export default async function AdminDashboard({ searchParams }: PageProps) {
  if (!(await isAdmin())) {
    redirect("/admin/login");
  }

  const params = await searchParams;

  const search = params.search || "";

  const page = Math.max(Number(params.page) || 1, 1);

  const limit = 10;

  const where = search
    ? {
        OR: [
          {
            title: {
              contains: search,
              mode: "insensitive" as const,
            },
          },
          {
            description: {
              contains: search,
              mode: "insensitive" as const,
            },
          },
          {
            location: {
              contains: search,
              mode: "insensitive" as const,
            },
          },
        ],
      }
    : {};

  const [posts, totalPosts, openPosts, jobs] = await Promise.all([
    prisma.post.findMany({
      where,
      orderBy: {
        createdAt: "desc",
      },
      skip: (page - 1) * limit,
      take: limit,
    }),

    prisma.post.count({
      where,
    }),

    prisma.post.count({
      where: {
        status: "OPEN",
      },
    }),

    prisma.post.count({
      where: {
        type: "JOB",
      },
    }),
  ]);

  const totalPages = Math.ceil(totalPosts / limit);

  async function logout() {
    "use server";

    await deleteAdminSession();

    redirect("/admin/login");
  }

  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-5 sm:px-5">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">
                Opportunity Board
              </p>

              <h1 className="mt-1 text-2xl font-bold sm:text-3xl">
                Admin Dashboard
              </h1>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-lg border border-stone-300 px-4 py-2 text-sm font-semibold hover:bg-stone-100"
              >
                <ExternalLink className="h-4 w-4" />
                Site
              </Link>

              <form action={logout}>
                <button className="inline-flex items-center gap-2 rounded-lg border border-stone-300 px-4 py-2 text-sm font-semibold hover:bg-stone-100">
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </form>

              <Link
                href="/admin/new"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800"
              >
                <Plus className="h-4 w-4" />
                New
              </Link>
            </div>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-4 py-6 sm:px-5">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border bg-white p-5">
            <div className="flex gap-3 items-center">
              <BriefcaseBusiness className="text-emerald-700" />

              <p className="text-sm text-stone-500">Total posts</p>
            </div>

            <p className="mt-3 text-3xl font-bold">{totalPosts}</p>
          </div>

          <div className="rounded-2xl border bg-white p-5">
            <p className="text-sm text-stone-500">Open posts</p>

            <p className="mt-3 text-3xl font-bold text-emerald-700">
              {openPosts}
            </p>
          </div>

          <div className="rounded-2xl border bg-white p-5">
            <div className="flex items-center gap-3">
              <Users />

              <p className="text-sm text-stone-500">Jobs</p>
            </div>

            <p className="mt-3 text-3xl font-bold">{jobs}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-5">
        <div className="rounded-2xl border bg-white shadow-sm overflow-hidden">
          <div className="border-b px-5 py-5">
            <h2 className="text-xl font-bold">All posts</h2>

            <p className="text-sm text-stone-500">Manage opportunities</p>

            <form className="mt-5 flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-stone-400" />

                <input
                  name="search"
                  defaultValue={search}
                  placeholder="Search title, location..."
                  className="w-full rounded-lg border border-stone-300 py-2 pl-10 pr-3 text-sm"
                />
              </div>

              <button className="rounded-lg bg-emerald-700 px-5 py-2 text-sm font-semibold text-white">
                Search
              </button>
            </form>
          </div>

          {posts.length === 0 ? (
            <div className="p-10 text-center">No posts found.</div>
          ) : (
            <div className="divide-y">
              {posts.map((post) => (
                <div
                  key={post.id}
                  className="flex flex-col gap-4 p-5 hover:bg-stone-50 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex gap-4">
                    {post.imageUrls.length > 0 && (
                      <img
                        src={post.imageUrls[0]}
                        alt=""
                        className="h-16 w-16 rounded-lg object-cover"
                      />
                    )}

                    <div>
                      <h3 className="font-bold">{post.title}</h3>

                      <p className="mt-2 text-sm text-stone-500">
                        {post.location}
                        {" · "}
                        {post.createdAt.toLocaleDateString("en-IN")}
                      </p>
                    </div>
                  </div>

                  <Link
                    href={`/admin/posts/${post.id}/edit`}
                    className="w-fit rounded-lg border px-4 py-2 text-sm font-semibold hover:bg-stone-100"
                  >
                    Edit
                  </Link>
                </div>
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <div className="flex justify-between border-t p-5">
              {page > 1 ? (
                <Link
                  href={`/admin?search=${search}&page=${page - 1}`}
                  className="rounded-lg border px-4 py-2 text-sm font-semibold"
                >
                  ← Previous
                </Link>
              ) : (
                <span />
              )}

              {page < totalPages && (
                <Link
                  href={`/admin?search=${search}&page=${page + 1}`}
                  className="rounded-lg border px-4 py-2 text-sm font-semibold"
                >
                  Next →
                </Link>
              )}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
