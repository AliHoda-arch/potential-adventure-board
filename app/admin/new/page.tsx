import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { isAdmin } from "@/lib/admin-auth";
import { PostType } from "@/app/generated/prisma/enums";
import ImageUpload from "@/components/ImageUpload";

export const metadata = {
  title: "Create Post | Admin | Opportunity Board",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function NewPostPage() {
  if (!(await isAdmin())) {
    redirect("/admin/login");
  }

  async function createPost(formData: FormData) {
    "use server";

    const title = String(formData.get("title") || "").trim();
    const description = String(formData.get("description") || "").trim();

    const type = String(formData.get("type") || "");

    const location = String(formData.get("location") || "").trim();

    const phone = String(formData.get("phone") || "").trim();

    const whatsappNumber = String(formData.get("whatsappNumber") || "").trim();

    const category = String(formData.get("category") || "").trim();

    const imageUrlsRaw = String(formData.get("imageUrls") || "[]");

    let imageUrls: string[] = [];

    try {
      const parsed = JSON.parse(imageUrlsRaw);

      if (Array.isArray(parsed)) {
        imageUrls = parsed.filter(
          (url): url is string => typeof url === "string",
        );
      }
    } catch (error) {
      console.error("Invalid imageUrls:", error);
    }

    if (
      !title ||
      !description ||
      !location ||
      !phone ||
      !whatsappNumber ||
      !category ||
      !Object.values(PostType).includes(type as PostType)
    ) {
      redirect("/admin/new?error=missing");
    }

    await prisma.post.create({
      data: {
        title,
        description,
        type: type as PostType,
        location,
        category,
        imageUrls,
        phone,
        whatsappNumber,
      },
    });

    redirect("/admin");
  }

  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-3xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
              Opportunity Board
            </p>

            <h1 className="mt-1 text-2xl font-bold sm:text-3xl">
              Create new post
            </h1>
          </div>

          <Link
            href="/admin"
            className="w-fit rounded-lg border border-stone-300 px-4 py-2 text-sm font-semibold hover:bg-stone-50"
          >
            ← Dashboard
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-3xl px-4 py-6 sm:px-5 sm:py-10">
        <form
          action={createPost}
          className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-8"
        >
          <div className="grid gap-5 sm:gap-6">
            <label>
              <span className="text-sm font-semibold">Post type</span>

              <select
                name="type"
                defaultValue="JOB"
                required
                className="mt-2 w-full rounded-lg border border-stone-300 bg-white px-3 py-3 text-sm"
              >
                <option value="JOB">Job Available</option>

                <option value="SEEKING_WORK">Looking for Work</option>
              </select>
            </label>

            <label>
              <span className="text-sm font-semibold">Title</span>

              <input
                name="title"
                required
                placeholder="Example: Experienced driver available"
                className="mt-2 w-full rounded-lg border border-stone-300 px-3 py-3 text-sm"
              />
            </label>

            <label>
              <span className="text-sm font-semibold">Description</span>

              <textarea
                name="description"
                required
                rows={6}
                placeholder="Add details, skills, timings, pay..."
                className="mt-2 w-full rounded-lg border border-stone-300 px-3 py-3 text-sm leading-6"
              />
            </label>

            <label>
              <span className="text-sm font-semibold">Category</span>

              <select
                name="category"
                required
                defaultValue=""
                className="mt-2 w-full rounded-lg border border-stone-300 bg-white px-3 py-3 text-sm"
              >
                <option value="" disabled>
                  Select category
                </option>

                <option>Construction</option>
                <option>Education</option>
                <option>Technology</option>
                <option>Healthcare</option>
                <option>Services</option>
                <option>Other</option>
              </select>
            </label>

            <label>
              <span className="text-sm font-semibold">Location</span>

              <input
                name="location"
                required
                placeholder="Example: Bhadohi, Uttar Pradesh"
                className="mt-2 w-full rounded-lg border border-stone-300 px-3 py-3 text-sm"
              />
            </label>

            <ImageUpload />

            <div className="grid gap-5 sm:grid-cols-2">
              <label>
                <span className="text-sm font-semibold">Phone number</span>

                <input
                  name="phone"
                  required
                  type="tel"
                  placeholder="9876543210"
                  className="mt-2 w-full rounded-lg border border-stone-300 px-3 py-3 text-sm"
                />
              </label>

              <label>
                <span className="text-sm font-semibold">WhatsApp number</span>

                <input
                  name="whatsappNumber"
                  required
                  type="tel"
                  placeholder="919876543210"
                  className="mt-2 w-full rounded-lg border border-stone-300 px-3 py-3 text-sm"
                />
              </label>
            </div>
          </div>

          <div className="mt-8 flex flex-col-reverse gap-3 border-t border-stone-100 pt-6 sm:flex-row sm:justify-end">
            <Link
              href="/admin"
              className="rounded-lg px-4 py-3 text-center text-sm font-semibold text-stone-600 hover:text-stone-900"
            >
              Cancel
            </Link>

            <button
              type="submit"
              className="rounded-lg bg-emerald-700 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800"
            >
              Publish post
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
