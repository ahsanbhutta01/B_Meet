'use client'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Info, LogOut, Moon, Plus, Sun, Video, X } from 'lucide-react'
import { signOut, useSession } from 'next-auth/react'
import { useTheme } from 'next-themes'
import Link from 'next/link'
import React, { useState } from 'react'

const Header = () => {
   const { data: session, status } = useSession()
   const [open, setOpen] = useState(false)
   const { theme, setTheme } = useTheme()

   function formatTimeDate() {
      const now = new Date()
      return now.toLocaleString("en-US", {
         hour: 'numeric',
         minute: 'numeric',
         hour12: true,
         weekday: 'short',
         month: 'short',
         day: 'numeric'
      })
   }

   const userPlaceHolder = session?.user?.name?.split(" ").map((name) => name[0]).join("")

   async function handleLogout() {
      await signOut({ callbackUrl: '/user-auth' })
   }

   return (
      <div className='flex items-center justify-between p-6 bg-white dark:bg-gray-900 border-b dark:border-gray-700'>

         <section className="flex items-center space-x-4">
            <Link href='/' className='flex items-center space-x-2'>
               <Video className='size-8 text-blue-500' />
               <span className="hidden md:block text-xl font-semibold text-gray-800 dark:text-white">
                  B. Meet
               </span>
            </Link>
         </section>

         <section className="flex items-center space-x-4">
            <span className="text-md text-gray-500 dark:text-gray-200">
               {formatTimeDate()}
            </span>
            <Button
               variant="ghost"
               size='icon'
               onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            >
               {
                  theme === 'dark' ? (
                     <Sun className='size-5 text-orange-500' />
                  ) : (
                     <Moon className='size-5 text-blue-500' />
                  )
               }
            </Button>
            <Button variant='ghost' size='icon' className='hidden md:block'>
               <Info className='size-5 ml-2' />
            </Button>
            <DropdownMenu open={open} onOpenChange={setOpen}>
               <DropdownMenuTrigger asChild>
                  <Avatar className='cursor-pointer '>
                     {

                        session?.user?.image ?
                           (<AvatarImage src={session?.user?.image} alt={session?.user?.name} />)
                           :
                           (
                              <AvatarFallback className='text-lg dark:bg-gray-300'>
                                 {userPlaceHolder}
                              </AvatarFallback>
                           )
                     }
                  </Avatar>
               </DropdownMenuTrigger>
               <DropdownMenuContent align='end' className='w-100 p-4'>

                  <div className="flex justify-between items-center mb-2">
                     <span className="text-md font-bold text-gray-600 dark:text-white">
                        {session?.user?.email}
                     </span>
                     <Button className='rounded-full p-4 cursor-pointer' variant='ghost' size='icon' onClick={() => setOpen(false)}>
                        <X className='size-5' />
                     </Button>
                  </div>

                  <div className="flex flex-col items-center mb-4">
                     <Avatar className='cursor-pointer size-20 mb-2'>
                        {

                           session?.user?.image ?
                              (
                                 <AvatarImage className=' mb-2
                              ' src={session?.user?.image} alt={session?.user?.name} />
                              )
                              :
                              (
                                 <AvatarFallback className='text-2xl dark:bg-gray-300'>
                                    {userPlaceHolder}
                                 </AvatarFallback>
                              )
                        }
                     </Avatar>
                     <h1 className="text-xl font-semibold mt-2">Hi, {session?.user?.name}!</h1>
                  </div>

                  <div className="flex mb-4 gap-2">
                     <Button className='w-1/2 h-14 rounded-l-full cursor-pointer text-md' variant='outline'>
                        <Plus className='size-4 mr-2' /> Add Account
                     </Button>
                     <Button className='w-1/2 h-14 rounded-l-full cursor-pointer text-md' variant='outline' onClick={handleLogout}>
                        <LogOut className='size-4 mr-2' /> SignOut
                     </Button>
                  </div>
                  
                  <div className="text-center text-sm text-gray-500">
                     <Link href="#" className='hover:bg-gray-300 p-2 rounded-lg'>
                        Privacy Policy
                     </Link>
                     {" . "}
                     <Link href="#" className='hover:bg-gray-300 p-2 rounded-lg'>
                        Terms of Services
                     </Link>
                  </div>

               </DropdownMenuContent>
            </DropdownMenu>
         </section>

      </div>
   )
}

export default Header
