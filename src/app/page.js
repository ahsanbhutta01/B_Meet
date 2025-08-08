'use client'

import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Loader from "./(components)/Loader";
import Header from "./(components)/Header";
import MeetingActions from "./(components)/MeetingActions";
import MeetingFeature from "./(components)/MeetingFeature";


export default function Home() {
  const [isLoading, setIsLoading] = useState(true)
  const { data: session, status } = useSession()

  useEffect(() => {
    if (status === 'authenticated') {
      setIsLoading(false)
      const hasShownWelcome = localStorage.getItem('hasShownWelcome')
      if (!hasShownWelcome) {
        toast.success(`Welcome back ${session?.user?.name}!`)
        localStorage.setItem('hasShownWelcome', 'true')
      }
    } else if (status === 'unauthenticated') {
      setIsLoading(false)
    }
  }, [session, status])

  if(isLoading) return <Loader/>

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-gray-900">
    <Header/>
    <main className="flex-grow pt-34">

      <section className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between">

          <div className="md:w-1/2 mb-8 md:mb-0">
            <h1 className="text-5xl font-bold mb-6 text-gray-900 dark:text-white">
              Video calls and meetings for everyone
            </h1>
            <p className="text-3xl text-gray-600 dark:text-gray-300 mb-12">
              Connect, collaborate and celebrate from anywhere with B. Meet
            </p>
            
            <MeetingActions/>
          </div>

          <div className="md:w-1/2">
            <MeetingFeature/>
          </div>

        </div>
      </section>

    </main>

    </div>
  );
}
