import React from "react";

function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-50 via-purple-50 to-indigo-50 flex items-center justify-center">
      <main className="flex flex-col items-center text-center px-6">
        <div className="relative">
          <h1 className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-16 text-9xl font-extrabold text-indigo-200 z-0 opacity-20">
            404
          </h1>
          <div className="relative z-10 bg-white rounded-2xl shadow-xl px-8 py-10 border border-gray-100">
        

            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              Oups! Page introuvable
            </h1>
            <p className="text-gray-500 mb-8">
              Nous ne trouvons pas la page que vous recherchez. Peut-être avez-vous fait une faute de frappe dans l'URL.
            </p>

            <div className="flex flex-col sm:flex-row sm:space-x-4">
              <a
                href="/"
                className="px-6 py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-all shadow-md hover:shadow-lg"
              >
                Retour à l'accueil
              </a>
              <a
                href="/contact"
                className="mt-4 sm:mt-0 px-6 py-3 border border-gray-300 text-gray-600 font-medium rounded-lg hover:bg-gray-100 hover:border-gray-400 transition-all shadow-md hover:shadow-lg"
              >
                Contacter le support
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default NotFound;
