import { redirect } from "next/navigation";
import { createAdminSession, isAdmin } from "@/lib/admin-auth";

type LoginPageProps = {
  searchParams: Promise<{ error?: string }>;
};

export default async function AdminLoginPage({
  searchParams,
}: LoginPageProps) {
  if (await isAdmin()) {
    redirect("/admin");
  }

  const { error } = await searchParams;

  async function login(formData: FormData) {
    "use server";

    const email = formData.get("email");
    const password = formData.get("password");

    if (
      email !== process.env.ADMIN_EMAIL ||
      password !== process.env.ADMIN_PASSWORD
    ) {
      redirect("/admin/login?error=invalid");
    }

    await createAdminSession();
    redirect("/admin");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-stone-50 px-5">
      <form
        action={login}
        className="w-full max-w-md rounded-2xl border border-stone-200 bg-white p-7 shadow-sm"
      >
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-emerald-700">
          Opportunity Board
        </p>

        <h1 className="mt-3 text-3xl font-bold text-gray-700">Admin login</h1>

        <p className="mt-2 text-sm text-stone-600">
          Sign in to manage public posts.
        </p>

        {error === "invalid" && (
          <p className="mt-5 rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
            Incorrect email or password.
          </p>
        )}

        <label className="mt-6 block text-sm font-semibold text-gray-500">
          Email
          <input
            name="email"
            type="email"
            required
            className="mt-2 w-full rounded-lg border border-stone-300 px-3 py-2.5 outline-none focus:border-emerald-600"
          />
        </label>

        <label className="mt-5 block text-sm font-semibold text-gray-500">
          Password
          <input
            name="password"
            type="password"
            required
            className="mt-2 w-full rounded-lg border border-stone-300 px-3 py-2.5 outline-none focus:border-emerald-600"
          />
        </label>

        <button
          type="submit"
          className="mt-7 w-full rounded-lg bg-stone-900 px-4 py-3 font-bold text-white hover:bg-stone-800"
        >
          Sign in
        </button>
      </form>
    </main>
  );
}