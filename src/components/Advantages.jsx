import React from 'react';
import { Users, GraduationCap, Clock, Award } from 'lucide-react';

export default function Advantages() {
  const features = [
    {
      icon: <GraduationCap className="h-8 w-8 text-indigo-600" />,
      title: "Tajribali Mentorlar",
      description: "IELTS darajasi 7.5 va 8.5 bo'lgan, xalqaro tajribaga ega kuchli mutaxassislar guruhidan dars oling."
    },
    {
      icon: <Users className="h-8 w-8 text-indigo-600" />,
      title: "Kichik Guruhlar",
      description: "Har bir o'quvchiga individual yondashuv ta'minlanishi uchun guruhlardagi o'quvchilar soni cheklangan."
    },
    {
      icon: <Clock className="h-8 w-8 text-indigo-600" />,
      title: "Moslashuvchan Vaqtlar",
      description: "Ertalabki, tushlikdan keyingi va kechki guruhlar — o'zingizga qulay vaqtni tanlash imkoniyati."
    },
    {
      icon: <Award className="h-8 w-8 text-indigo-600" />,
      title: "Kafolatlangan Natija",
      description: "Vazifalarni va darslarni qoldirmay qatnashgan o'quvchilarning maqsadli ballga erishishiga kafolat beramiz."
    }
  ];

  return (
    <section id="advantages" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Nega aynan bizni tanlashadi?
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Biz shunchaki til o'rgatmaymiz, biz sizga natijaga olib boruvchi eng qisqa va samarali yo'lni ko'rsatamiz.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((item, index) => (
            <div 
              key={index} 
              className="p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:shadow-xl hover:bg-white transition duration-300 group"
            >
              <div className="bg-indigo-50 p-3 rounded-xl inline-block group-hover:bg-indigo-600 group-hover:text-white transition duration-300">
                <div className="group-hover:scale-110 transition duration-300">
                  {item.icon}
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mt-4 mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}