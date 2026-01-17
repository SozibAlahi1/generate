import NextAuth, { DefaultSession } from "next-auth"

declare module "next-auth" {
  /**
   * Returned by `useSession`, `getSession` and received as a prop on the `SessionProvider` React Context
   */
  interface Session {
    user: {
      /** The user's role. */
      role: string;
      /** Whether the user is a premium member. */
      isPremium: boolean;
      /** The user's ID. */
      id: string;
    } & DefaultSession["user"]
  }

  interface User {
    role: string;
    isPremium: boolean;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role: string;
    isPremium: boolean;
    id: string;
  }
}
