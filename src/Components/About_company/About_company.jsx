import React, { useState, useEffect } from "react";
import axios from "axios";
import { HiOutlineRocketLaunch, HiOutlineEye } from "react-icons/hi2";

export default function About() {
  const [leaders, setLeaders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaders = async () => {
      try {
        // We fetch from the 'leaders' endpoint we created in urls.py
        const response = await axios.get("http://127.0.0.1:8000/api/leaders/");
        setLeaders(response.data);
      } catch (error) {
        console.error("Rahbariyat ma'lumotlarini yuklashda xatolik:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaders();
  }, []);

  return (
    <main className="bg-[#f5f6f8]">
      {/* Hero Section */}
      <section className="relative flex min-h-[300px] items-center justify-center overflow-hidden sm:min-h-[360px] md:min-h-[460px]">
        <img
          src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1800&q=80"
          alt="Kompaniya haqida hero"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[#0b2d5c]/80" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b2d5c]/55 to-[#071a36]/85" />

        <div className="relative z-10 px-5 text-center text-white">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-white/70 sm:text-xs md:mb-4">
            Kompaniya haqida
          </p>
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl md:text-7xl">
            Bizning poydevorimiz
          </h1>
        </div>
      </section>

      {/* Info Section */}
      <section className="px-4 py-14 sm:px-6 sm:py-16 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <h2 className="mb-6 text-3xl font-bold leading-tight text-[#0f2a4d] sm:text-4xl md:mb-8 md:text-5xl">
              Biz kimmiz?
            </h2>

            <div className="space-y-5 text-[15px] leading-8 text-[#5d6674] sm:text-base md:text-[18px] md:leading-10">
              <p>
                Struktura Engineering — bu O‘zbekiston qurilish bozorida o‘zining
                mustahkam o‘rniga ega bo‘lgan, zamonaviy muhandislik yechimlari va
                innovatsion loyihalar markazi. Biz yirik xalqaro standartlar asosida 
                ishlovchi korporatsiyamiz.
              </p>
              <p>
                Har bir chizmada aniqlik, har bir g‘ishtda mas’uliyat — bu bizning bosh mezonimizdir.
              </p>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[640px]">
            <div className="absolute -left-3 -top-3 hidden h-16 w-16 bg-[#183153] sm:block md:-left-4 md:-top-4 md:h-24 md:w-24" />
            <img
              src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80"
              alt="Muhandislik jamoasi"
              className="relative h-[260px] w-full object-cover shadow-[0_20px_60px_rgba(15,23,42,0.12)] sm:h-[340px] md:h-[430px]"
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="px-4 py-6 sm:px-6 md:px-8 md:py-10">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 md:gap-8">
          <div className="border-l-4 border-[#183153] bg-white p-6 sm:p-8 md:p-10">
            <div className="mb-6 flex h-14 w-14 items-center justify-center bg-[#f2f4f7] text-[#183153] sm:h-16 sm:w-16">
              <HiOutlineRocketLaunch className="text-2xl sm:text-[30px]" />
            </div>
            <h3 className="mb-4 text-2xl font-semibold text-[#0f2a4d] sm:text-3xl">Missiyamiz</h3>
            <p className="text-[15px] leading-8 text-[#5d6674] sm:text-base md:text-[18px] md:leading-9">
              Innovatsion muhandislik yechimlari orqali xavfsiz, barqaror va estetik jihatdan mukammal muhit yaratish.
            </p>
          </div>

          <div className="border-l-4 border-[#183153] bg-white p-6 sm:p-8 md:p-10">
            <div className="mb-6 flex h-14 w-14 items-center justify-center bg-[#f2f4f7] text-[#183153] sm:h-16 sm:w-16">
              <HiOutlineEye className="text-2xl sm:text-[30px]" />
            </div>
            <h3 className="mb-4 text-2xl font-semibold text-[#0f2a4d] sm:text-3xl">Niyatimiz (Vision)</h3>
            <p className="text-[15px] leading-8 text-[#5d6674] sm:text-base md:text-[18px] md:leading-9">
              O‘rta Osiyo mintaqasida muhandislik va qurilish nazorati sohasida eng ishonchli va yetakchi brendga aylanish.
            </p>
          </div>
        </div>
      </section>

      {/* Dynamic Leadership Section */}
      <section className="px-4 py-14 sm:px-6 sm:py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-10 text-3xl font-bold text-[#0f2a4d] sm:mb-12 sm:text-4xl md:mb-16 md:text-5xl">
            Rahbariyat
          </h2>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {loading ? (
              // Simple Loading Skeleton
              [1, 2, 3].map((n) => (
                <div key={n} className="animate-pulse">
                  <div className="h-[400px] w-full bg-gray-200" />
                  <div className="mt-4 h-6 w-3/4 bg-gray-200" />
                  <div className="mt-2 h-4 w-1/2 bg-gray-200" />
                </div>
              ))
            ) : (
              leaders.map((person) => (
                <div key={person.id} className="group">
                  <div className="overflow-hidden bg-white shadow-[0_10px_30px_rgba(15,23,42,0.06)]">
                    <img
                      src={person.img} // Django returns the full URL automatically
                      alt={person.name}
                      className="h-[320px] w-full object-cover object-top transition duration-500 group-hover:scale-[1.03] sm:h-[360px] md:h-[420px]"
                    />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-[#183153] sm:text-2xl">
                    {person.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#7a8594] sm:text-sm">
                    {person.role}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
    </main>
  );
}