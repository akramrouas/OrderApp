import Link from "../../../components/link/index"
import { Routes } from "@/constants/enums"
import { getCurrentLocale } from "@/lib/getCurrentLocale"
import {ArrowRightCircle} from "lucide-react"
import getTrans from "../../../lib/translation" 


async function Hero() {
  const locale = await getCurrentLocale();
  const {experience,buttons}  = await getTrans(locale)

  return (

    <div className="bg-gradient-to-br from-purple-50 to-purple-100 overflow-hidden">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="flex flex-col md:flex-row items-center">
          {/* Left side - Text and buttons */}  
          <div className="w-full md:w-1/2 mb-12 md:mb-0 md:pr-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-purple-900 mb-4 font-serif leading-tight">
              <span className="text-amber-600"></span>  {experience.title}
            </h1>
            <p className="text-lg text-gray-700 mb-8 max-w-lg">
              {experience.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
                <Link
                    href={Routes.MENU}
                    className="inline-flex items-center justify-center bg-purple-800 hover:bg-purple-700 text-white font-medium py-3 px-8 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 gap-2"
                >
                   {buttons.orderNow}
                    <ArrowRightCircle className="w-5 h-5" />
                </Link>
                <Link
                    href={Routes.ABOUT}
                    className="inline-flex items-center justify-center bg-white hover:bg-gray-100 text-purple-800 font-medium py-3 px-8 rounded-full shadow-md border border-purple-200 transition-all duration-300 gap-2"
                >
                    {buttons.moreInfo}
                    <ArrowRightCircle className="w-5 h-5" />
                </Link>
                </div>

          </div>

          {/* Right side - Taco illustration */}
          <div className="w-full md:w-1/2 relative">
            <div className="relative w-full h-[400px] md:h-[500px]">
              <svg className="w-full h-full" viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Decorative background circle */}
                <circle cx="250" cy="250" r="200" fill="#F9FAFB" stroke="#E5E7EB" strokeWidth="2" />

                {/* Plate */}
                <ellipse cx="250" cy="350" rx="150" ry="30" fill="#E5E7EB" />

                {/* Taco shell */}
                <path
                  d="M150 200C150 200 200 350 250 350C300 350 350 200 350 200C350 200 300 250 250 250C200 250 150 200 150 200Z"
                  fill="#F0C05A"
                  stroke="#B45309"
                  strokeWidth="3"
                />

                {/* Taco filling - lettuce */}
                <path
                  d="M160 210C160 210 200 330 250 330C300 330 340 210 340 210C340 210 300 240 250 240C200 240 160 210 160 210Z"
                  fill="#4ADE80"
                />

                {/* Taco filling - tomatoes */}
                <circle cx="200" cy="260" r="10" fill="#EF4444" />
                <circle cx="230" cy="280" r="10" fill="#EF4444" />
                <circle cx="270" cy="280" r="10" fill="#EF4444" />
                <circle cx="300" cy="260" r="10" fill="#EF4444" />

                {/* Taco filling - cheese */}
                <path
                  d="M180 290C180 290 220 310 250 310C280 310 320 290 320 290"
                  stroke="#FBBF24"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray="1 12"
                />

                {/* Crown above taco */}
                <path
                  d="M220 160L250 130L280 160L290 140L270 170H230L210 140L220 160Z"
                  fill="#FFD700"
                  stroke="#8B5CF6"
                  strokeWidth="2"
                />

                {/* Sparkles */}
                <path d="M150 180L160 170L170 180L160 190L150 180Z" fill="#FFD700" />
                <path d="M330 180L340 170L350 180L340 190L330 180Z" fill="#FFD700" />
                <path d="M250 100L255 90L260 100L255 110L250 100Z" fill="#FFD700" />

                {/* Sauce drops */}
                <path d="M190 220C190 220 185 240 195 240C205 240 200 220 190 220Z" fill="#DC2626" />
                <path d="M310 220C310 220 305 240 315 240C325 240 320 220 310 220Z" fill="#DC2626" />
              </svg>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-10 -right-10 w-20 h-20 bg-yellow-400 rounded-full opacity-20"></div>
            <div className="absolute bottom-10 -left-10 w-16 h-16 bg-purple-400 rounded-full opacity-20"></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero
