import { signIn } from "@/auth";
import { AuthError } from "next-auth";
import { redirect } from "next/navigation";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bishopric Login",
  description: "Sign in to manage sacrament meetings.",
};

export default function LoginPage() {
  async function login(formData: FormData) {
    "use server";

    try {
      await signIn("credentials", {
        email: formData.get("email"),
        password: formData.get("password"),
        redirectTo: "/meetings/new",
      });
    } catch (error) {
      if (error instanceof AuthError) {
        redirect("/login/error");
      }

      throw error;
    }
  }

  return (
    <main className="mx-auto max-w-md p-6">
      <h1 className="mb-6 text-3xl font-bold">
        Bishopric Login
      </h1>

      <form action={login} className="space-y-4">
        <div>
          <label htmlFor="email" className="block mb-1">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="w-full rounded border p-2"
          />
        </div>

        <div>
          <label htmlFor="password" className="block mb-1">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
            className="w-full rounded border p-2"
          />
        </div>

        <button className="rounded bg-green-700 px-5 py-2 text-white">
          Sign In
        </button>
      </form>
    </main>
  );
}
