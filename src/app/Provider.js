'use client'

import { SessionProvider } from 'next-auth/react'
import { ThemeProvider } from 'next-themes';
import { Toaster } from 'react-hot-toast';


export function Providers({ children, session }) {
   return (
      <SessionProvider session={session}>
         <Toaster
            position="top-center"
            reverseOrder={false}
            toastOptions={{
               duration: 3000,
               style: { fontSize: '18px' }
            }}
         />
         <ThemeProvider attribute="class" >
            {children}
         </ThemeProvider>

      </SessionProvider>
   )
}