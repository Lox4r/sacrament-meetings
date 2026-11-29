import Link from "next/link";

export default function LoginErrorPage() {
  return (
    <main className="mx-auto max-w-md p-6">
      <h1 className="text-2xl font-bold">Login failed</h1>
      <p className="my-4">
        Invalid email or password, or authentication is unavailable.
      </p>
      <Link href="/login" className="text-blue-600 underline">
        Try again
      </Link>
    </main>
  );
}
