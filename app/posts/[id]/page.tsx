import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  BriefcaseBusiness,
  MapPin,
  MessageCircle,
  Phone,
  UserRound,
} from "lucide-react";
import { prisma } from "@/lib/prisma";

type PostDetailsPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({
  params,
}: PostDetailsPageProps): Promise<Metadata> {
  const { id } = await params;

  const post = await prisma.post.findFirst({
    where: {
      id,
      status: "OPEN",
    },
  });

  if (!post) {
    return {
      title: "Opportunity Not Found",
    };
  }

  return {
    title: `${post.title} | Opportunity Board`,
    description: post.description.slice(0, 160),

    openGraph: {
      title: `${post.title} | Opportunity Board`,
      description: post.description.slice(0, 160),
      type: "article",
      images: post.imageUrls.map((image) => ({
        url: image,
        width: 1200,
        height: 630,
        alt: post.title,
      })),
    },

    twitter: {
      card: "summary_large_image",
      title: `${post.title} | Opportunity Board`,
      description: post.description.slice(0, 160),
      images: post.imageUrls,
    },
  };
}

export default async function PostDetailsPage({
  params,
}: PostDetailsPageProps) {
  const { id } = await params;

  const post = await prisma.post.findFirst({
    where: {
      id,
      status: "OPEN",
    },
  });

  if (!post) {
    notFound();
  }

  const isJob = post.type === "JOB";

  const cleanPhone = post.phone.replace(/\D/g, "");
  const cleanWhatsapp = post.whatsappNumber.replace(/\D/g, "");

  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-4 sm:px-5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-stone-700 hover:text-stone-950"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-4xl px-4 py-6 sm:px-5 sm:py-12">
        <article className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
          {/* Images */}
          {post.imageUrls.length > 0 && (
            <div className="grid grid-cols-2 gap-2 bg-stone-100 sm:grid-cols-3">
              {post.imageUrls.map((image, index) => (
                <img
                  key={image}
                  src={image}
                  alt={`${post.title} - Image ${index + 1}`}
                  className={`
                    h-40
                    w-full
                    object-cover
                    sm:h-56
                    ${index === 0 ? "col-span-2 sm:col-span-2" : ""}
                  `}
                />
              ))}
            </div>
          )}

          <div className="p-5 sm:p-10">
            {/* Type + Date */}
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold sm:text-sm ${
                  isJob
                    ? "bg-blue-50 text-blue-700"
                    : "bg-emerald-50 text-emerald-700"
                }`}
              >
                {isJob ? (
                  <BriefcaseBusiness className="h-4 w-4" />
                ) : (
                  <UserRound className="h-4 w-4" />
                )}

                {isJob ? "Job Available" : "Looking for Work"}
              </span>

              <span className="text-xs text-stone-500 sm:text-sm">
                Posted{" "}
                {post.createdAt.toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
            </div>

            {/* Title */}
            <h1 className="mt-5 text-2xl font-bold leading-tight tracking-tight sm:text-4xl">
              {post.title}
            </h1>

            {/* Location */}
            <div className="mt-4 flex items-center gap-2 text-sm text-stone-600 sm:text-base">
              <MapPin className="h-5 w-5 text-emerald-700" />
              <span>{post.location}</span>
            </div>

            {/* Description */}
            <div className="mt-8 border-t border-stone-100 pt-6 sm:pt-8">
              <h2 className="text-lg font-bold">Description</h2>

              <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-stone-700 sm:text-base">
                {post.description}
              </p>
            </div>

            {/* Contact */}
            <div className="mt-8 rounded-xl border border-stone-200 bg-stone-50 p-5 sm:mt-10 sm:p-6">
              <h2 className="text-lg font-bold">Contact</h2>

              <p className="mt-1 text-sm text-stone-600">
                Contact directly for more details.
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <a
                  href={`tel:${cleanPhone}`}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-stone-800 transition hover:bg-stone-100"
                >
                  <Phone className="h-4 w-4" />
                  Call
                </a>

                <a
                  href={`https://wa.me/${cleanWhatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </article>
      </section>
    </main>
  );
}
