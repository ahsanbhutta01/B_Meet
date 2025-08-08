'use client'

import { Button } from '@/components/ui/button'
import { useSession } from 'next-auth/react'
import Image from 'next/image'
import { useParams, useRouter } from 'next/navigation'
import React, { useEffect, useRef, useState } from 'react'
import toast from 'react-hot-toast'

const VideoMeeting = () => {
   const params = useParams()
   const roomId = params.roomid
   const { data: session, status } = useSession()
   const router = useRouter()
   const containerRef = useRef(null)
   const [zp, setZp] = useState(null)
   const [isInMeeting, setIsInMeeting] = useState(null)

   useEffect(() => {
      let zegoInstance
      if (status === 'authenticated' && session?.user?.name && containerRef.current) {
         import('@zegocloud/zego-uikit-prebuilt').then(({ ZegoUIKitPrebuilt }) => {
            joinMeeting(containerRef, ZegoUIKitPrebuilt)
         })
      } else if (status === 'unauthenticated') {
         toast.error("Please login first")
      }

      return () => {
         if (zp) {
            zp.destroy()
         }
      }
   }, [status, session])

   async function joinMeeting(element, ZegoUIKitPrebuilt) {
      const appID = Number(process.env.NEXT_PUBLIC_ZEGOAPP_ID)
      const serverSecret = process.env.NEXT_PUBLIC_ZEGO_SERVER_SECRET

      if (!appID || !serverSecret) {
         throw new Error("Please provide app and secret key")
      }

      const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
         appID,
         serverSecret,
         roomId,
         session?.user?.id || Date.now().toString(),
         session?.user?.name || "Guest"
      )

      const zegoInstance = ZegoUIKitPrebuilt.create(kitToken)
      setZp(zegoInstance)

      zegoInstance.joinRoom({
         container: element.current,
         sharedLinks: [
            {
               name: 'Join via this link',
               url: `${window.location.origin}/video-meeting/${roomId}`,
            },
         ],
         scenario: { mode: ZegoUIKitPrebuilt.GroupCall },
         showAudioVideoSettingsButton: true,
         showScreenSharingButton: true,
         showTurnOffRemoteCameraButton: true,
         showTurnOffRemoteMicrophoneButton: true,
         showRemoveUserButton: true,
         onJoinRoom: () => {
            toast.success("Meeting join successfully")
            setIsInMeeting(true)
         },
         onLeaveRoom: () => {
            endMeeting()
         },
      })
   }

   function endMeeting() {
      if (zp) zp.destroy()
      toast.success("Meeting ended successfully")
      setZp(null)
      setIsInMeeting(false)
      router.push('/')
   }

   return (
      <div className='flex flex-col min-h-screen bg-gray-400 dark:bg-gray-900'>

         <section className={`flex-grow flex-col flex md:flex-row relative ${isInMeeting ? 'h-screen' : ''}`}>
            <div
               className="video-container flex-grow"
               ref={containerRef}
               style={{ height: isInMeeting ? '100%' : 'calc(100vh - 4rem)' }}
            ></div>
         </section>

         {
            !isInMeeting && (
               <div className="flex flex-col">

                  <div className="p-6">
                     <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">
                        Meeting Info
                     </h2>
                     <p className="text-md mb-4 text-gray-600 dark:text-gray-300">
                        Participant - {session?.user?.name}
                     </p>
                     <Button
                        onClick={endMeeting}
                        className='w-full bg-red-500 hover:bg-red-200 text-white hover:text-black'
                     >
                        End Meeting
                     </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 bg-gray-200 dark:bg-gray-800">

                     <div className="text-center">
                        <Image
                           src='/images/videoQuality.jpg'
                           alt='feature_1'
                           width={150}
                           height={150}
                           className='mx-auto mb-2 rounded-full'
                        />
                        <h3 className="text-lg font-semibold mb-1 text-gray-800 dark:text-white">
                           HD Video Quality
                        </h3>
                        <p className='text-md text-gray-600 dark:text-gray-300'>
                           Experience crystal clear video calls
                        </p>
                     </div>

                     <div className="text-center">
                        <Image
                           src='/images/screenShare.jpg'
                           alt='feature_1'
                           width={150}
                           height={150}
                           className='mx-auto mb-2 rounded-full'
                        />
                        <h3 className="text-lg font-semibold mb-1 text-gray-800 dark:text-white">
                           Screen Sharing
                        </h3>
                        <p className='text-md text-gray-600 dark:text-gray-300'>
                           Easily share your screen with participant
                        </p>
                     </div>

                     <div className="text-center">
                        <Image
                           src='/images/videoSecure.jpg'
                           alt='feature_1'
                           width={150}
                           height={150}
                           className='mx-auto mb-2 rounded-full'
                        />
                        <h3 className="text-lg font-semibold mb-1 text-gray-800 dark:text-white">
                           Secure Meetings
                        </h3>
                        <p className='text-md text-gray-600 dark:text-gray-300'>
                           Your meetings are protected and private
                        </p>
                     </div>
                  </div>

               </div>
            )
         }
      </div>
   )
}

export default VideoMeeting
