import { authOptions } from "@/app/server/auth"
import NextAuth from "next-auth"

// Create the NextAuth handler
const handler = NextAuth(authOptions)

// Export named handlers for each HTTP method
export const GET = handler
export const POST = handler