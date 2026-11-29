import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { z } from "zod";

export const { handlers, auth, signIn, signOut } = NextAuth({
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
  },
  providers: [
    Credentials({
      credentials: {
        email: {},
        password: {},
      },
      async authorize(credentials) {
        const result = z.object({
          email: z.string().email(),
          password: z.string().min(1).max(72),
        }).safeParse(credentials);

        if (!result.success) return null;

        const email = process.env.BISHOPRIC_EMAIL;
        const hash = process.env.BISHOPRIC_PASSWORD_HASH;

        if (!email || !hash) return null;

        if (result.data.email.toLowerCase() !== email.toLowerCase()) {
          return null;
        }

        const valid = await bcrypt.compare(result.data.password, hash);

        if (!valid) return null;

        return {
          id: "bishopric",
          name: "Bishopric",
          email,
        };
      },
    }),
  ],
});
