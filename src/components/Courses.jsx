import React from 'react';
import { Calendar, Clock, BookOpen, ArrowUpRight } from 'lucide-react';

export default function Courses() {
  const coursesList = [
    {
      title: "General English",
      level: "Pre-A1 dan B2 gacha",
      duration: "6 oy",
      lessonsPerWeek: "Haftada 3 marta / 2 soatdan",
      description: "Ingliz tilini noldan boshlab, grammatika va so'z boyligini tizimli o'stirish, gapirishni erkinlashtirish kursi.",
      price: "450 000 so'm / oy",
      badge: "Eng ommabop"
    },
    {
      title: "IELTS Foundation",
      level: "B1 dan B2 gacha",
      duration: "3 oy",
      lessonsPerWeek: "Haftada 3 marta / 2 soatdan",
      description: "IELTS formatiga ilk qadam. Akademik so'zlar, writing va reading strategiyalarini mukammal o'rganish muhiti.",
      price: "500 000 so'm / oy",
      badge: "Sifat kafolati"
    },
    {
      title: "IELTS Intensive",
      level: "B2 va undan yuqori",
      duration: "2 oy",
      lessonsPerWeek: "Haftada 6 marta / 2.5 soatdan",
      description: "Qisqa muddatda yuqori ball (7.0+) olishni maqsad qilganlar uchun har kuni mock testlar va chuqur tahlildan iborat intensiv kurs.",
      price: "700 000 so'm / oy",
      badge: "Yuqori natija"
    }
  ];

  return (
    <section id="courses" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Bizning o'quv dasturlarimiz
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            O'z maqsadlaringizga mos keladigan kursni tanlang va til o'rganishni bugundanoq boshlang.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {coursesList.map((course, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-xl transition duration-300 relative"
            >
              <div className="absolute top-4 right-4 bg-indigo-50 text-indigo-700 text-xs font-semibold px-3 py-1 rounded-full border border-indigo-100">
                {course.badge}
              </div>

              <div className="p-8">
                <div className="text-sm font-semibold text-indigo-600 uppercase tracking-wider mb-2">
                  {course.level}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{course.title}</h3>
                <p className="text-gray-600 text-sm mb-6 leading-relaxed">{course.description}</p>

                <div className="space-y-3 pt-4 border-t border-gray-50">
                  <div className="flex items-center text-gray-500 text-sm space-x-3">
                    <Clock className="h-4 w-4 text-gray-400" />
                    <span>Davomiyligi: <strong>{course.duration}</strong></span>
                  </div>
                  <div className="flex items-center text-gray-500 text-sm space-x-3">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <span>Grafik: {course.lessonsPerWeek}</span>
                  </div>
                </div>
              </div>

              <div className="p-8 bg-gray-50/50 border-t border-gray-100 flex items-center justify-between mt-auto">
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wider">Narxi</p>
                  <p className="text-lg font-bold text-gray-900">{course.price}</p>
                </div>
                <a
                  href="#contact"
                  className="bg-white hover:bg-indigo-600 hover:text-white border border-gray-200 hover:border-indigo-600 text-gray-700 p-3 rounded-xl transition duration-300 inline-flex items-center shadow-sm group"
                >
                  <span className="sr-only">Yozilish</span>
                  <ArrowUpRight className="h-5 w-5 group-hover:rotate-45 transition duration-300" />
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}