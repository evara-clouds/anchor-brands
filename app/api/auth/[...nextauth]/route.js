export const dynamic = 'force-dynamic';

import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import { supabase } from '../../../../lib/supabase'
import bcrypt from 'bcryptjs'

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        const { data: seller } = await supabase
          .from('sellers')
          .select('*')
          .eq('email', credentials.email)
          .single()
        
        if (seller && await bcrypt.compare(credentials.password, seller.password_hash)) {
          return { id: seller.id, email: seller.email, name: seller.store_name }
        }
        return null
      }
    })
  ],
  pages: {
    signIn: '/seller/login',
  },
  secret: process.env.NEXTAUTH_SECRET,
})

export { handler as GET, handler as POST }
