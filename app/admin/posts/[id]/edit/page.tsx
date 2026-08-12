import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { isAdmin } from "@/lib/admin-auth";
import { PostStatus, PostType } from "@/app/generated/prisma/enums";
import ImageUpload from "@/components/ImageUpload";

export const metadata = {
  title: "Edit Post | Opportunity Board",
  robots: {
    index: false,
    follow: false,
  },
};

type EditPostPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditPostPage({ params }: EditPostPageProps) {
  if (!(await isAdmin())) {
    redirect("/admin/login");
  }

  const { id } = await params;

  const post = await prisma.post.findUnique({
    where: {
      id,
    },
  });

  if (!post) {
    notFound();
  }

  async function updatePost(formData: FormData) {
    "use server";

    const title = String(formData.get("title") || "").trim();

    const description = String(formData.get("description") || "").trim();

    const type = String(formData.get("type") || "");

    const location = String(formData.get("location") || "").trim();

    const phone = String(formData.get("phone") || "").trim();

    const whatsappNumber = String(formData.get("whatsappNumber") || "").trim();

    const status = String(formData.get("status") || "");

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
      !Object.values(PostType).includes(type as PostType) ||
      !Object.values(PostStatus).includes(status as PostStatus)
    ) {
      redirect(`/admin/posts/${id}/edit?error=missing`);
    }

    await prisma.post.update({
      where: {
        id,
      },

      data: {
        title,
        description,
        type: type as PostType,
        location,
        category,
        imageUrls,
        phone,
        whatsappNumber,
        status: status as PostStatus,
      },
    });

    redirect("/admin");
  }

  async function deletePost() {
    "use server";

    await prisma.post.delete({
      where: {
        id,
      },
    });

    redirect("/admin");
  }

  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-3xl flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
              Opportunity Board
            </p>

            <h1 className="mt-1 text-2xl font-bold tracking-tight">
              Edit post
            </h1>
          </div>

          <Link
            href="/admin"
            className="
              rounded-lg
              border
              border-stone-300
              px-4
              py-2
              text-center
              text-sm
              font-semibold
              text-stone-700
              hover:bg-stone-50
            "
          >
            ← Dashboard
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-3xl px-4 py-8 sm:px-5 sm:py-10">
        <form
          action={updatePost}
          className="
            rounded-2xl
            border
            border-stone-200
            bg-white
            p-4
            shadow-sm
            sm:p-8
          "
        >
          <div className="grid gap-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <label>
                <span className="text-sm font-semibold">Post type</span>

                <select
                  name="type"
                  defaultValue={post.type}
                  className="
                    mt-2
                    w-full
                    rounded-lg
                    border
                    border-stone-300
                    px-3
                    py-2.5
                  "
                >
                  <option value="JOB">Job Available</option>

                  <option value="SEEKING_WORK">Looking for Work</option>
                </select>
              </label>

              <label>
                <span className="text-sm font-semibold">Status</span>

                <select
                  name="status"
                  defaultValue={post.status}
                  className="
                    mt-2
                    w-full
                    rounded-lg
                    border
                    border-stone-300
                    px-3
                    py-2.5
                  "
                >
                  <option value="OPEN">Open</option>

                  <option value="CLOSED">Closed</option>
                </select>
              </label>
            </div>

            <label>
              <span className="text-sm font-semibold">Title</span>

              <input
                name="title"
                defaultValue={post.title}
                className="
                  mt-2
                  w-full
                  rounded-lg
                  border
                  border-stone-300
                  px-3
                  py-2.5
                "
              />
            </label>

            <label>
              <span className="text-sm font-semibold">Description</span>

              <textarea
                name="description"
                rows={6}
                defaultValue={post.description}
                className="
                  mt-2
                  w-full
                  rounded-lg
                  border
                  border-stone-300
                  px-3
                  py-2.5
                "
              />
            </label>

            <label>
              <span className="text-sm font-semibold">Category</span>

              <select
                name="category"
                required
                defaultValue={post.category ?? ""}
                className="
                  mt-2
                  w-full
                  rounded-lg
                  border
                  border-stone-300
                  bg-white
                  px-3
                  py-2.5
                "
              >
                <option value="" disabled>
                  Select category
                </option>

                <option value="Construction">Construction</option>

                <option value="Education">Education</option>

                <option value="Technology">Technology</option>

                <option value="Healthcare">Healthcare</option>

                <option value="Services">Services</option>

                <option value="Other">Other</option>
              </select>
            </label>

            <label>
              <span className="text-sm font-semibold">Location</span>

              <input
                name="location"
                defaultValue={post.location}
                className="
                  mt-2
                  w-full
                  rounded-lg
                  border
                  border-stone-300
                  px-3
                  py-2.5
                "
              />
            </label>

            <ImageUpload currentImages={post.imageUrls} />

            <div className="grid gap-6 sm:grid-cols-2">
              <label>
                <span className="text-sm font-semibold">Phone number</span>

                <input
                  name="phone"
                  defaultValue={post.phone}
                  className="
                    mt-2
                    w-full
                    rounded-lg
                    border
                    border-stone-300
                    px-3
                    py-2.5
                  "
                />
              </label>

              <label>
                <span className="text-sm font-semibold">WhatsApp number</span>

                <input
                  name="whatsappNumber"
                  defaultValue={post.whatsappNumber}
                  className="
                    mt-2
                    w-full
                    rounded-lg
                    border
                    border-stone-300
                    px-3
                    py-2.5
                  "
                />
              </label>
            </div>
          </div>

          <div
            className="
              mt-8
              flex
              flex-col-reverse
              gap-3
              border-t
              border-stone-100
              pt-6
              sm:flex-row
              sm:justify-end
            "
          >
            <Link
              href="/admin"
              className="
                w-full
                rounded-lg
                px-4
                py-2.5
                text-center
                text-sm
                font-semibold
                text-stone-600
                hover:text-stone-900
                sm:w-auto
              "
            >
              Cancel
            </Link>

            <button
              type="submit"
              className="
                w-full
                rounded-lg
                bg-emerald-700
                px-5
                py-2.5
                text-sm
                font-semibold
                text-white
                hover:bg-emerald-800
                sm:w-auto
              "
            >
              Save changes
            </button>
          </div>
        </form>

        <form action={deletePost} className="mt-5">
          <button
            type="submit"
            className="
              w-full
              rounded-lg
              border
              border-red-200
              bg-red-50
              px-4
              py-2.5
              text-sm
              font-semibold
              text-red-700
              hover:bg-red-100
              sm:w-auto
            "
          >
            Delete post
          </button>
        </form>
      </section>
    </main>
  );
}
