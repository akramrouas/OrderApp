import Link from "next/link"
import { Routes } from "@/constants/enums"
import { ArrowRightCircle, Crown, MapPin, Phone, Mail, Clock, Send, MessageCircle, Star } from "lucide-react"
import { getCurrentLocale } from "@/lib/getCurrentLocale"
import getTrans from "@/lib/translation" 

export default async function Contact() {
  
  const locale = await getCurrentLocale();
  const {contact}  = await getTrans(locale)
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-50 to-purple-100 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex justify-center mb-6">
              <MessageCircle className="w-16 h-16 text-amber-600" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-purple-900 mb-6 font-serif">
            Contact <span className="text-amber-600"> {contact.title} </span>
            </h1>
            <p className="text-xl text-gray-700 mb-8 leading-relaxed">
              {contact.intro}
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info Section */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-purple-100">
              <h2 className="text-3xl font-bold text-purple-900 mb-6 font-serif"> {contact.form.message} </h2>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                    {contact.form.labels.firstname}
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                      placeholder= {contact.form.placeholders.fullName}
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                    {contact.form.labels.lastName}
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                      placeholder= {contact.form.placeholders.fullName}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  {contact.form.labels.email}

                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    placeholder= {contact.form.placeholders.email}
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  {contact.form.labels.phone}

                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    placeholder="01 23 45 67 89"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                  {contact.form.labels.subject}

                  </label>
                  <select
                    id="subject"
                    name="subject"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                  >
                    <option value="">Sélectionnez un sujet</option>
                    <option value="commande">Question sur une commande</option>
                    <option value="reservation">Réservation</option>
                    <option value="feedback">Commentaire/Suggestion</option>
                    <option value="partenariat">Partenariat</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    {contact.form.message} *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all resize-none"
                    placeholder= {contact.form.placeholders.subject}
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-purple-800 hover:bg-purple-700 text-white font-medium py-3 px-6 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
                >
                  {contact.form.button}
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div className="bg-gradient-to-br from-purple-50 to-amber-50 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-purple-900 mb-6 font-serif"> {contact.contactInfoTitle} </h3>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-purple-800" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-purple-900 mb-1">Adresse</h4>
                      <p className="text-gray-700">
                        <br />
                        {contact.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-amber-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-purple-900 mb-1">Phone</h4>
                      <p className="text-gray-700">+33 1 23 45 67 89</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-purple-800" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-purple-900 mb-1">Email</h4>
                      <p className="text-gray-700">contact@royaltacos.fr</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-amber-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-purple-900 mb-1"> {contact.openingHoursTitle} </h4>
                      <div className="text-gray-700 space-y-1">
                        <p> {contact.openingHours.mondayThursday} </p>
                        <p> {contact.openingHours.fridaySaturday}  </p>
                        <p>{contact.openingHours.sunday}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="bg-gray-100 rounded-2xl p-8 text-center">
                <div className="w-full h-64 bg-gradient-to-br from-purple-200 to-amber-200 rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-16 h-16 text-purple-800 mx-auto mb-4" />
                    <h4 className="text-lg font-semibold text-purple-900 mb-2"> {contact.findUsTitle} </h4>
                    <p className="text-gray-700"> {contact.findUs} </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-20 bg-gradient-to-r from-purple-50 to-amber-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-purple-900 mb-4 font-serif">{contact.faqTitle} </h2>
            <p className="text-gray-700 max-w-2xl mx-auto">
              {contact.faqDescription}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-lg font-semibold text-purple-900 mb-3"> {contact.faq[0].question} </h3>
              <p className="text-gray-600">
              {contact.faq[0].answer}
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-lg font-semibold text-purple-900 mb-3">{contact.faq[1].question}</h3>
              <p className="text-gray-600">
              {contact.faq[1].answer}
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-lg font-semibold text-purple-900 mb-3">{contact.faq[2].question}</h3>
              <p className="text-gray-600">
              {contact.faq[2].answer}
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-lg font-semibold text-purple-900 mb-3">{contact.faq[3].question}</h3>
              <p className="text-gray-600">
              {contact.faq[3].answer}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-purple-800 to-purple-900">
        <div className="container mx-auto px-4 text-center">
          <Crown className="w-16 h-16 text-amber-400 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-serif"> {contact.callToActionTitle} </h2>
          <p className="text-purple-100 text-lg mb-8 max-w-2xl mx-auto">
            {contact.callToActionText}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={Routes.MENU}
              className="inline-flex items-center justify-center bg-amber-600 hover:bg-amber-500 text-white font-medium py-3 px-8 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 gap-2"
            >
             {contact.buttons.orderNow}
              <ArrowRightCircle className="w-5 h-5" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center bg-transparent hover:bg-white/10 text-white font-medium py-3 px-8 rounded-full border-2 border-white transition-all duration-300 gap-2"
            >
            {contact.buttons.learnMore}
              <Star className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
