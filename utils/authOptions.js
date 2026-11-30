import GoogleProvider from "next-auth/providers/google";
import connectDB from "@/config/db";
import User from "@/models/Users";

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      authorization: {
        params: {
          prompt: "consent",
          access_type: "offline",
          response_type: "code",
        },
      },
    }),
  ],
  callbacks: {
    async signIn({ profile }) {
      try {
        await connectDB();

        const userExists = await User.findOne({ email: profile.email });

        if (!userExists) {
          await User.create({
            email: profile.email,
            username: profile.name.slice(0, 20),
            image: profile.picture,
          });
        }
        return true;
      } catch (error) {
        console.error(error);
        return false;
      }
      //4. Return true to allow sign in
      return true;
    },
    async session({ session }) {
      //1. Get user from database
      const user = await User.findOne({ email: session.user.email });
      //2. Assign user id from the session
      if (user) {
        session.user.id = user._id.toString();
        //3. Return session
      }
      return session;
    },
  },
};
