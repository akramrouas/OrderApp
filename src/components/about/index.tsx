import Link from "next/link"
import { Routes } from "@/constants/enums"
import { ArrowRightCircle, Crown, Heart, Star, Users, Award, ChefHat } from "lucide-react"
import { getCurrentLocale } from "@/lib/getCurrentLocale"
import getTrans from "@/lib/translation" 

export default async  function About() {

  const locale = await getCurrentLocale();
  const {about}  = await getTrans(locale)

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-50 to-purple-100 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex justify-center mb-6">
              <Crown className="w-16 h-16 text-amber-600" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-purple-900 mb-6 font-serif">
            Our <span className="text-amber-600"> {about.heroTitle} </span>
            </h1>
            <p className="text-xl text-gray-700 mb-8 leading-relaxed">
             {about.heroSubtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-purple-900 mb-6 font-serif"> {about.storyTitle} </h2>
              <p className="text-gray-700 mb-6 leading-relaxed">
                {about.storyParagraph1}
              </p>
              <p className="text-gray-700 mb-6 leading-relaxed">
               {about.storyParagraph2}
              </p>
              <div className="flex items-center gap-4 text-purple-800">
                <Award className="w-6 h-6" />
                <span className="font-medium"> {about.award} </span>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-purple-100 to-amber-50 rounded-2xl p-8 shadow-lg">
                <svg className="w-full h-80" viewBox="0 0 400 320" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Chef illustration */}
                  <circle cx="200" cy="160" r="120" fill="#F3F4F6" stroke="#E5E7EB" strokeWidth="2" />

                  {/* Chef hat */}
                  <path
                    d="M150 120C150 120 170 100 200 100C230 100 250 120 250 120C250 110 240 100 200 100C160 100 150 110 150 120Z"
                    fill="white"
                    stroke="#D1D5DB"
                    strokeWidth="2"
                  />
                  <ellipse cx="200" cy="120" rx="50" ry="15" fill="white" stroke="#D1D5DB" strokeWidth="2" />

                  {/* Chef face */}
                  <circle cx="200" cy="160" r="40" fill="#FEF3C7" />
                  <circle cx="190" cy="150" r="3" fill="#374151" />
                  <circle cx="210" cy="150" r="3" fill="#374151" />
                  <path d="M190 170C190 170 200 180 210 170" stroke="#374151" strokeWidth="2" strokeLinecap="round" />

                  {/* Mustache */}
                  <path
                    d="M185 165C185 165 195 168 200 165C205 168 215 165 215 165"
                    stroke="#374151"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />

                  {/* Taco in hands */}
                  <path
                    d="M120 220C120 220 140 250 170 250C200 250 220 220 220 220"
                    fill="#F0C05A"
                    stroke="#B45309"
                    strokeWidth="2"
                  />
                  <path d="M130 225C130 225 150 245 170 245C190 245 210 225 210 225" fill="#4ADE80" />

                  {/* Sparkles around */}
                  <path d="M100 140L105 135L110 140L105 145L100 140Z" fill="#FFD700" />
                  <path d="M290 140L295 135L300 140L295 145L290 140Z" fill="#FFD700" />
                  <path d="M320 200L325 195L330 200L325 205L320 200Z" fill="#FFD700" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-20 bg-gradient-to-r from-purple-50 to-amber-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-purple-900 mb-4 font-serif"> {about.valuesTitle} </h2>
            <p className="text-gray-700 max-w-2xl mx-auto">
              {about.valuesSubtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-purple-800" />
              </div>
              <h3 className="text-xl font-bold text-purple-900 mb-3"> {about.passionTitle} </h3>
              <p className="text-gray-600">
                {about.passionText}
              </p>
            </div>

            <div className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="text-xl font-bold text-purple-900 mb-3"> {about.qualityTitle} </h3>
              <p className="text-gray-600">
                {about.qualityText}
              </p>
            </div>

            <div className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-purple-800" />
              </div>
              <h3 className="text-xl font-bold text-purple-900 mb-3"> {about.communityTitle} </h3>
              <p className="text-gray-600">
                {about.communityText}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-purple-900 mb-4 font-serif"> {about.teamTitle} </h2>
            <p className="text-gray-700 max-w-2xl mx-auto">
            {about.teamSubtitle} 
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-purple-200 to-amber-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <ChefHat className="w-16 h-16 text-purple-800" />
              </div>
              <h3 className="text-xl font-bold text-purple-900 mb-2"> {about.team[0].name} </h3>
              <p className="text-amber-600 font-medium mb-2"> {about.team[0].role} </p>
              <p className="text-gray-600 text-sm"> {about.team[0].description}</p>
            </div>

            <div className="text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-amber-200 to-purple-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Users className="w-16 h-16 text-amber-600" />
              </div>
              <h3 className="text-xl font-bold text-purple-900 mb-2"> {about.team[1].name} </h3>
              <p className="text-amber-600 font-medium mb-2">{about.team[1].role}</p>
              <p className="text-gray-600 text-sm"> {about.team[1].description} </p>
            </div>

            <div className="text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-purple-200 to-amber-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Star className="w-16 h-16 text-purple-800" />
              </div>
              <h3 className="text-xl font-bold text-purple-900 mb-2">{about.team[2].name}</h3>
              <p className="text-amber-600 font-medium mb-2">{about.team[2].role}</p>
              <p className="text-gray-600 text-sm">{about.team[2].description}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      
    </div>
  )
}
