'use client'

import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Input } from '@/components/ui/input'
import { Copy, Link2, LinkIcon, Plus, Video } from 'lucide-react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { v4 as uuid4 } from 'uuid'
import Loader from './Loader'

const MeetingActions = () => {
   const { data: session } = useSession()
   const [isLoading, setIsLoading] = useState()
   const [isDialogOpen, setIsDialogOpen] = useState(false)
   const [baseUrl, setBaseUrl] = useState("")
   const router = useRouter()
   const [generatedMeetingUrl, setGeneratedMeetingUrl] = useState("")
   const [meetingLink, setMeetingLink] = useState("")

   useEffect(() => {
      setBaseUrl(window.location.origin)
   }, [])

   function handleCreateMeetingLink() {
      const roomId = uuid4()
      const url = `${baseUrl}/video-meeting/${roomId}`
      setGeneratedMeetingUrl(url)
      setIsDialogOpen(true)
      toast.success("Meeting link generated successfully!")

   }

   function copyToClipboard() {
      navigator.clipboard.writeText(generatedMeetingUrl)
      toast.success("Meeting link copied")
      setIsDialogOpen(false)
   }

   function handleJoinMeeting(){
      if(meetingLink){
         setIsLoading(true);

         const formatedLink = meetingLink.includes('http' || 'https') ? meetingLink : `${baseUrl}/video-meeting/${meetingLink}`
         router.push(formatedLink)
         toast.success("Joining meeting...")
      }else{
         toast.error("Please enter a valid link!")
      }
   }

   function handleStartMeeting(){
      setIsLoading(true)

      const roomId = uuid4()
      const meetingUrl = `${baseUrl}/video-meeting/${roomId}`
      router.push(meetingUrl)
      toast.success("Joining meeting...")
   }

   return (
      <>
         {isLoading && <Loader/>}

         <div className='flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4'>

            <DropdownMenu>

               <DropdownMenuTrigger asChild>
                  <Button className="w-full sm:w-auto cursor-pointer text-md" size="lg">
                     <Video className='size-5 mr-2' />
                     New meeting
                  </Button>
               </DropdownMenuTrigger>
               <DropdownMenuContent>
                  <DropdownMenuItem onClick={handleCreateMeetingLink} className='text-md'>
                     <Link2 className='size-5 mr-2' />
                     Create a meeting for later
                  </DropdownMenuItem>
                  <DropdownMenuItem className='text-md' onClick={handleStartMeeting}>
                     <Plus className='size-6 mr-2' />
                     Start an instant meeting
                  </DropdownMenuItem>
               </DropdownMenuContent>

            </DropdownMenu>

            <section className="flex w-full sm:w-auto relative">
               <span className='absolute left-2 top-1/2 transform -translate-y-1/2 '>
                  <LinkIcon className='size-5 text-gray-400' />
               </span>
               <Input
                  placeholder="Enter a code or link"
                  className='pl-8 rounded-r-none pr-10'
                  value={meetingLink}
                  onChange={(e)=>setMeetingLink(e.target.value)}
               />
               <Button variant="ghost" className='rounded-l-none cursor-pointer text-md' onClick={handleJoinMeeting}>
                  Join
               </Button>
            </section>

         </div>

         <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogContent className='max-w-sm rounded-lg p-6'>

               <DialogHeader>
                  <DialogTitle className='text-3xl font-normal'>
                     Here&apos;s your joining information
                  </DialogTitle>
               </DialogHeader>

               <div className="flex flex-col space-y-4">
                  <p className="text-md text-gray-600 dark:text-gray-300">
                     Send this to people that you want to meet with. Make sure that you save it so that you can use it later too
                  </p>
                  <div className="flex items-center justify-between bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
                     <span className="text-gray-700  dark:text-gray-200">
                        {generatedMeetingUrl.slice(0, 50)}.....
                     </span>
                     <Button className='hover:bg-gray-200' onClick={copyToClipboard} variant="ghost">
                        <Copy className='size-5 text-orange-500'/>
                     </Button>
                  </div>
               </div>

            </DialogContent>

         </Dialog>
      </>
   )
}

export default MeetingActions
