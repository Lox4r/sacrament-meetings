import { auth, signOut } from "@/auth";
import Link from "next/link";

export default async function AuthNavigation() {
  const session = await auth();

  if (!session?.user) {
    return (
      <Link href="/login" className="font-medium text-blue-600">
        Sign In
      </Link>
    );
  }

  return (
    <form action={async () => {
      "use server";
      await signOut({ redirectTo: "/" });
    }}>
      <button className="rounded bg-red-700 px-4 py-2 text-white">
        Sign Out
      </button>
    </form>
  );
}
