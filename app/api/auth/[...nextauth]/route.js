import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import connectDb from "@/db/Connectdb";
import User from "@/models/User";

export const authoptions = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_ID,
      clientSecret: process.env.GOOGLE_SECRET,
    }),
  ],

  // 🔥 IMPORTANT
  session: {
    strategy: "jwt",
  },

  callbacks: {
    // 🟢 1. SignIn (DB sync)
    async signIn({ user, account }) {
      try {
        await connectDb();

        let existingUser = await User.findOne({ email: user.email });

        if (!existingUser) {
          await User.create({
            name: user.name,
            email: user.email,
            image: user.image,
            provider: account.provider, // 🔥 add this
            isProfileComplete: false,
          });
        }

        return true;
      } catch (error) {
        console.error("SignIn Error:", error);
        return false;
      }
    },

    // 🟢 2. JWT (store extra data)
    async jwt({ token, user }) {
      if (user) {
        await connectDb();

        const dbUser = await User.findOne({ email: user.email });

        token.id = dbUser._id.toString();
        token.role = dbUser.role;
        token.isProfileComplete = dbUser.isProfileComplete;
      }

      return token;
    },

    // 🟢 3. Session (send to frontend)
    async session({ session, token }) {
      if (token) {
        session.user.id = token.id;
        session.user.role = token.role;
        session.user.isProfileComplete = token.isProfileComplete;
      }

      return session;
    },
  },

  pages: {
    signIn: "/", // optional custom login page
  },

  secret: process.env.NEXTAUTH_SECRET,
});

export { authoptions as GET, authoptions as POST };