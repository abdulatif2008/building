import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  HiOutlineBuildingOffice2,
  HiOutlineCog6Tooth,
  HiOutlineClipboardDocumentCheck,
  HiOutlineArrowRight,
} from "react-icons/hi2";

const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

const stats = [
  { value: "15+", label: "Yillik tajriba" },
  { value: "200+", label: "Muvaffaqiyatli loyihalar" },
  { value: "50+", label: "Professional mutaxassislar" },
];

const services = [
  {
    title: "Loyiha boshqaruvi",
    text: "Loyihaning boshlanishidan to foydalanishga topshirilgungacha qadar to‘liq nazorat va boshqaruv.",
    icon: HiOutlineClipboardDocumentCheck,
  },
  {
    title: "Texnik nazorat",
    text: "Qurilish jarayonida sifat standartlari va xavfsizlik qoidalariga rioya etilishini ta'minlash.",
    icon: HiOutlineCog6Tooth,
  },
  {
    title: "Sanoat qurilishi",
    text: "Yirik sanoat obyektlari va murakkab muhandislik inshootlarini loyihalash hamda qurish.",
    icon: HiOutlineBuildingOffice2,
  },
];

function SectionLabel({ children }) {
  return (
    <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#183153]">
      {children}
    </p>
  );
}

export default function Home() {
  const [projects, setProjects] = useState([]);
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // CORRECTED: Pointing to actual content endpoints
        const [projectsRes, newsRes] = await Promise.all([
          axios.get(`${API_URL}/api/projects/`),
          axios.get(`${API_URL}/api/news/`)
        ]);

        // Limit to top 3 for home display
        setProjects(projectsRes.data.slice(0, 3));
        setNews(newsRes.data.slice(0, 3));
      } catch (error) {
        console.error("Ma'lumotlarni yuklashda xatolik:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#183153] border-t-transparent"></div>
      </div>
    );
  }

  return (
    <main>
      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1800&q=80"
            alt="Hero"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0f172a]/40" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0f172a]/10 via-[#efb742]/25 to-[#0f172a]/65" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-28 lg:px-10 lg:pb-36 lg:pt-36">
          <div className="max-w-3xl">
            <SectionLabel><span className="text-[#dbe7ff]">Professional muhandislik markazi</span></SectionLabel>
            <h1 className="max-w-2xl text-5xl font-bold leading-[0.95] text-white md:text-6xl lg:text-7xl">
              Zamonaviy <br /> infratuzilma
            </h1>
            <p className="mt-8 text-lg text-white/85 md:text-2xl">
              Kelajakni birgalikda quramiz
            </p>
            <div className="mt-12 flex flex-wrap gap-4">
              <Link to="/projects" className="inline-flex items-center justify-center rounded-md bg-[#e8edf8] px-8 py-4 text-base font-semibold text-[#183153] transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-lg">
                Obyektlar bilan tanishing
              </Link>
              <Link to="/contact" className="inline-flex items-center justify-center rounded-md border border-white/70 px-8 py-4 text-base font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-[#183153] hover:shadow-lg">
                Bog‘lanish
              </Link>
            </div>
          </div>

          <div className="relative mt-20 ml-auto max-w-5xl">
            <div className="grid gap-8 bg-white px-8 py-10 shadow-[0_20px_60px_rgba(15,23,42,0.14)] md:grid-cols-3 md:px-10">
              {stats.map((item) => (
                <div key={item.label}>
                  <h3 className="text-4xl font-bold text-[#183153]">{item.value}</h3>
                  <p className="mt-2 text-sm font-semibold uppercase tracking-[0.16em] text-[#6b7280]">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="bg-[#f5f6f8] px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              <SectionLabel>Xizmatlarimiz</SectionLabel>
              <h2 className="max-w-2xl text-4xl font-bold tracking-tight text-[#111827] md:text-6xl">
                Asosiy Yo‘nalishlar
              </h2>
            </div>
            <p className="max-w-xl pt-2 text-xl leading-9 text-[#4b5563]">
              Bizning muhandislik jamoamiz loyihaning har qanday bosqichida yuqori aniqlikdagi yechimlarni taqdim etadi.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <Link key={service.title} to="/contact" className="group rounded-[2px] border border-transparent bg-white p-10 transition duration-300 hover:-translate-y-1 hover:border-[#d7deea] hover:shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
                  <div className="mb-10 inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#eff4fb] text-[#183153] transition duration-300 group-hover:bg-[#183153] group-hover:text-white">
                    <Icon className="text-[30px]" />
                  </div>
                  <h3 className="text-2xl font-semibold text-[#111827]">{service.title}</h3>
                  <p className="mt-6 text-lg leading-9 text-[#4b5563]">{service.text}</p>
                  <div className="mt-8 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-[#183153] opacity-0 transition duration-300 group-hover:opacity-100">
                    Batafsil <HiOutlineArrowRight className="text-lg" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section className="bg-white px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionLabel>Portfel</SectionLabel>
          <div className="flex items-end justify-between gap-6">
            <h2 className="text-4xl font-bold tracking-tight text-[#111827] md:text-6xl">So‘nggi obyektlar</h2>
            <Link to="/projects" className="hidden text-base font-semibold text-[#183153] underline underline-offset-8 lg:inline-block">
              Barcha obyektlar
            </Link>
          </div>

          <div className="mt-14 grid auto-rows-[220px] grid-cols-1 gap-5 md:grid-cols-3 lg:auto-rows-[240px]">
            {projects.map((project, index) => (
              <Link
                key={project.id}
                to={`/projects`}
                className={`group relative overflow-hidden ${
                  index === 0 ? "md:col-span-2 md:row-span-2" : index === 1 ? "md:col-span-1 md:row-span-2" : "md:col-span-3 md:row-span-1"
                }`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-widest text-white/70">{project.category}</p>
                    <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                  </div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition group-hover:bg-white group-hover:text-[#183153]">
                    <HiOutlineArrowRight className="text-xl" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* NEWS SECTION */}
      <section className="bg-[#f5f6f8] px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-end justify-between gap-6">
            <h2 className="text-4xl font-bold tracking-tight text-[#111827] md:text-6xl">Yangiliklar</h2>
            <Link to="/news" className="text-base font-semibold text-[#183153] underline underline-offset-8">
              Barcha yangiliklar
            </Link>
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-3">
            {news.map((item) => (
              <Link key={item.id} to="/news" className="group block overflow-hidden">
                <div className="overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-[250px] w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-[#183153]">
                  {item.formatted_date || new Date(item.date).toLocaleDateString('uz-UZ')}
                </p>
                <h3 className="mt-5 text-[24px] font-semibold leading-tight text-[#111827] transition duration-300 group-hover:text-[#183153] line-clamp-2">
                  {item.title}
                </h3>
                <p className="mt-5 text-base leading-7 text-[#4b5563] line-clamp-3">{item.text}</p>
                <div className="mt-6 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-[#183153]">
                  Batafsil <HiOutlineArrowRight className="text-lg transition duration-300 group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}