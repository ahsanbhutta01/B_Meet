'use client'

import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"
import { useState } from "react"


const slides = [
   {
      image: "https://www.gstatic.com/meet/user_edu_get_a_link_light_90698cd7b4ca04d3005c962a3756c42d.svg",
      title: "Get a link you can share",
      description: "Click New meeting to get a link you can send to people you want to meet with",
   },
   {
      image: "https://www.gstatic.com/meet/user_edu_scheduling_light_b352efa017e4f8f1ffda43e847820322.svg",
      title: "Plan ahead",
      description: "Click New meeting to schedule meetings in Google Calendar and send invites to participants",
   },
   {
      image: "https://www.gstatic.com/meet/user_edu_safety_light_e04a2bbb449524ef7e49ea36d5f25b65.svg",
      title: "Your meeting is safe",
      description: "No one can join a meeting unless invited or admitted by the host",
   },
]

const MeetingFeature = () => {
   const [currentSlide, setCurrentSlide] = useState(0)

   function nextSlide() {
      const nextIndex = (currentSlide + 1) % slides.length;
      setCurrentSlide(nextIndex)
   }
   function prevSlide() {
      const nextIndex = (currentSlide - 1 + slides.length) % slides.length;
      setCurrentSlide(nextIndex)
   }
   return (
      <div className="flex flex-col items-center">

         <section className="relative">
            <Image
               src={slides[currentSlide].image}
               alt='meeting feature'
               width={300}
               height={300}
               className="rounded-full size-40 md:w-64 md:h-64"
            />
            <Button
               variant='ghost'
               size='icon'
               className='absolute top-1/2 -left-10 transform -translate-y-1/2 -translate-x-full'
               onClick={prevSlide}
            >
               <ChevronLeft className="size-6" />
            </Button>
            <Button
               variant='ghost'
               size='icon'
               className='absolute top-1/2 -right-10 transform -translate-y-1/2 translate-x-full'
               onClick={nextSlide}
            >
               <ChevronRight className="size-6" />
            </Button>
         </section>

         <h2 className="text-2xl font-semibold mt-6 mb-2 text-gray-900 dark:text-white">
            {slides[currentSlide].title}
         </h2>
         <p className="text-gray-600 dark:text-gray-300 text-center max-w-sm">
            {slides[currentSlide].description}
         </p>

         <section className="flex justify-center space-x-2 mt-4">
            {slides.map((_, index) => (
               <div
                  key={index}
                  className={`size-3 rounded-full ${index === currentSlide ? 'bg-blue-600' : 'bg-gray-300'}`}
               >

               </div>
            ))}
         </section>

      </div>
   )
}

export default MeetingFeature
