import React from 'react';
import { ArrowRight, CheckCircle } from 'lucide-react';

export default function Hero() {
  return (
    <div className="bg-gradient-to-br from-indigo-50 to-white pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Chap tomon: Matnlar va Tugma */}
        <div className="space-y-6">
          <div className="inline-flex items-center space-x-2 bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm font-medium">
            <CheckCircle className="h-4 w-4" />
            <span>Yangi mavsum uchun qabul boshlandi!</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight">
            Ingliz tilini <span className="text-indigo-600">3 oyda</span> ishonchli gapiring!
          </h1>
          
          <p className="text-lg text-gray-600">
            Noldan boshlab IELTS 7+ darajagacha tajribali ustozlar nazoratida o'rganing. 
            Zamonaviy metodika va doimiy speaking muhiti sizni kutmoqda.
          </p>
          
          <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
            <a 
              href="#contact" 
              className="inline-flex items-center justify-center bg-indigo-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-indigo-700 transition space-x-2 shadow-lg shadow-indigo-200"
            >
              <span>Bepul sinov darsiga yozilish</span>
              <ArrowRight className="h-5 w-5" />
            </a>
            <a 
              href="#courses" 
              className="inline-flex items-center justify-center bg-white border border-gray-300 text-gray-700 px-6 py-3 rounded-xl font-medium hover:bg-gray-50 transition"
            >
              Kurslarimiz bilan tanishish
            </a>
          </div>
        </div>

        {/* O'ng tomon: Rasm yoki Vizual qism */}
        <div className="flex justify-center">
          <div className="relative w-full max-w-md">
            {/* Orqa fondagi bezak element */}
            <div className="absolute top-0 -left-4 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
            <div className="absolute -bottom-8 right-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob bottom-20"></div>
            
            {/* Asosiy vizual blok */}
            <div className="relative bg-white p-8 rounded-2xl shadow-xl border border-gray-100 text-center space-y-4">
              <div className="text-5xl">🚀</div>
              <h3 className="text-xl font-bold text-gray-900">Interaktiv Metodika</h3>
              <p className="text-gray-500 text-sm">
                Faqat quruq grammatika emas, balki jonli muloqot va o'yinlar orqali til o'rganish.
              </p>
              <div className="pt-4 border-t border-gray-100 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-2xl font-bold text-indigo-600">95%</p>
                  <p className="text-xs text-gray-500">IELTS natija</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-indigo-600">1000+</p>
                  <p className="text-xs text-gray-500">Bitiruvchilar</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}