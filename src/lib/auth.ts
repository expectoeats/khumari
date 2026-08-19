import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

// Demo users — replace with real MongoDB lookup after DB is connected
const DEMO_ADMIN_USERS = [
  { id: "1", name: "Adarsh Kumar", email: "admin@khumari.com", password: "admin123", role: "admin" },
  { id: "2", name: "Divya Sharma", email: "manager@khumari.com", password: "manager123", role: "manager" },
  { id: "3", name: "Kiran Patel", email: "receptionist@khumari.com", password: "recep123", role: "receptionist" },
];

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const { email, password } = credentials as { email: string; password: string };
        const user = DEMO_ADMIN_USERS.find(
          (u) => u.email === email && u.password === password
        );
        if (!user) return null;
        return { id: user.id, name: user.name, email: user.email, role: user.role };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as { role?: string }).role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as { role?: string }).role = token.role as string;
      }
      return session;
    },
  },
  pages: {
    signIn: "/admin/login",
  },
  session: { strategy: "jwt" },
  secret: process.env.NEXTAUTH_SECRET ?? "demo-secret-change-in-production",
});
