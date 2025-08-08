import dbConnect from "@/lib/dbConnect";
import NextAuth from "next-auth";
import GitHubProvider from "next-auth/providers/github"
import GoogleProvider from "next-auth/providers/google";
import User from '@/models/user.models'

export const authOptions = {
   providers: [
      GoogleProvider({
         clientId: process.env.GOOGLE_CLIENT_ID,
         clientSecret: process.env.GOOGLE_CLIENT_SECRET
      }),
      GitHubProvider({
         clientId: process.env.GITHUB_ID,
         clientSecret: process.env.GITHUB_SECRET
      })
   ],
   callbacks: {
      async signIn({ user, profile }) {
         await dbConnect()
         let newUser = await User.findOne({ email: user.email })
         if (!newUser) {
            newUser = await User.create({
               name: profile.name,
               email: profile.email,
               profilePicture: profile.picture,
               isVerified: profile.email_verified ? true : false
            })
         }
         user.id = newUser._id.toString()
         return true
      },

      async jwt({ token, user, account }) {
         // if (user && account) {
         //    console.log("▶ initial jwt call");
         //    console.log(" user:", user);
         //    console.log(" account:", account);
         //    console.log(" token:", token);
         // }

         if (user) {
            token.id = user.id;
         }
         if (account) {
            token.accessToken = account.access_token
         }
         return token
      },

      async session({ session, token }) {
         session.user.id = token.id
         // console.log("session",session)
         return session
      }

   },

   session: {
      strategy: "jwt",
      maxAge: 90 * 24 * 60 * 60,
   },
   pages: {
      signIn: "/user-auth"
   }
}


const handler = NextAuth(authOptions)
export { handler as POST, handler as GET }