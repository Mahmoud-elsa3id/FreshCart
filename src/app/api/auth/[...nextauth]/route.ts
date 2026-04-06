import { nextAuthConfig } from "@/auth";
import NextAuth from "next-auth";

const handeler = NextAuth(nextAuthConfig)
export {handeler as GET ,handeler as POST}