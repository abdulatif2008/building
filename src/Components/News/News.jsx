import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  HiOutlineMagnifyingGlass,
  HiOutlineArrowRight,
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
} from "react-icons/hi2";

const ITEMS_PER_PAGE = 6;

function NewsCard({ item }) {
  return (
    <article className="group">
      <div className="overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="h-[220px] w-full object-cover transition duration-500 group-hover:scale-105 sm:h-[240px]"
        />
      </div>
      <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7a8594]">
        {item.formatted_date}
      </p>
      <h3 className="mt-3 text-[24px] font-semibold leading-tight text-[#183153] transition group-hover:text-[#0f2a4d]">
        {item.title}
      </h3>
      <p className="mt-3 text-sm leading-7 text-[#5f6b7a] sm:text-[15px] line-clamp-3">
        {item.text}
      </p>
    </article>
  );
}

export default function News() {
  const [news, setNews] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [subStatus, setSubStatus] = useState({ type: "", msg: "" });

  // 1. Fetch News from Backend
  useEffect(() => {
    setLoading(true);
    axios.get(`http://127.0.0.1:8000/api/news/?search=${searchTerm}`)
      .then(res => {
        setNews(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Xabarlarni yuklashda xatolik:", err);
        setLoading(false);
      });
  }, [searchTerm]);

  // 2. Newsletter Subscription Handler
  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;
    try {
      await axios.post("http://127.0.0.1:8000/api/newsletter/", { email });
      setSubStatus({ type: "success", msg: "Muvaffaqiyatli obuna bo'lindi!" });
      setEmail("");
    } catch (err) {
      setSubStatus({ type: "error", msg: "Bu email allaqachon ro'yxatdan o'tgan yoki xato." });
    }
  };

  // Logic to separate featured and latest
  const featuredNews = news.find(n => n.is_featured) || news[0];
  const sidebarNews = news.filter(n => n.id !== featuredNews?.id).slice(0, 3);
  const otherNews = news.filter(n => n.id !== featuredNews?.id);

  // Pagination
  const totalPages = Math.ceil(otherNews.length / ITEMS_PER_PAGE);
  const paginatedNews = otherNews.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  if (loading && news.length === 0) return <div className="p-20 text-center">Yuklanmoqda...</div>;

  return (
    <main className="bg-[#f5f6f8] px-4 py-10 sm:px-6 md:px-8 md:py-14">
      <div className="mx-auto max-w-[1200px]">
        {/* Header */}
        <div className="flex flex-col gap-6 border-b border-[#dbe2ec] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#183153]">Arxivlar va ma'lumotlar</p>
            <h1 className="text-4xl font-bold text-[#0f2a4d] sm:text-5xl md:text-6xl">Yangiliklar</h1>
          </div>
          <div className="w-full lg:max-w-[360px]">
            <div className="relative">
              <HiOutlineMagnifyingGlass className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9ca3af]" />
              <input
                type="text"
                placeholder="Yangiliklarni qidirish..."
                className="h-12 w-full border border-[#e5eaf1] bg-white pl-11 pr-4 text-sm outline-none focus:border-[#cad4e3]"
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Main Section */}
        <section className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_360px]">
          {/* Featured Article */}
          <div>
            {featuredNews && (
              <article>
                <div className="relative overflow-hidden">
                  <img src={featuredNews.image} alt={featuredNews.title} className="h-[260px] w-full object-cover sm:h-[360px] lg:h-[420px]" />
                  <span className="absolute left-5 top-5 bg-[#183153] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white">
                    {featuredNews.label || "Muhim"}
                  </span>
                </div>
                <p className="mt-5 text-sm text-[#6f7b8b]">{featuredNews.formatted_date}</p>
                <h2 className="mt-3 text-[32px] font-semibold leading-tight text-[#183153] sm:text-[40px]">{featuredNews.title}</h2>
                <p className="mt-4 text-[16px] leading-8 text-[#5f6b7a] line-clamp-4">{featuredNews.text}</p>
                <button className="mt-6 inline-flex items-center gap-2 border-b border-[#183153] pb-1 text-sm font-semibold uppercase text-[#183153]">
                  Batafsil o'qish <HiOutlineArrowRight />
                </button>
              </article>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-8">
            <div className="border-t-[3px] border-[#183153] pt-6">
              <h3 className="text-[32px] font-semibold text-[#183153]">So'nggi yangiliklar</h3>
              <div className="mt-6 space-y-6">
                {sidebarNews.map((item) => (
                  <div key={item.id} className="border-b border-[#dbe2ec] pb-5">
                    <p className="text-sm text-[#6f7b8b]">{item.formatted_date}</p>
                    <h4 className="mt-2 text-[18px] font-semibold leading-7 text-[#183153] line-clamp-2">{item.title}</h4>
                  </div>
                ))}
              </div>
            </div>

            {/* Newsletter Form */}
            <div className="bg-[#f0f2f5] p-6 sm:p-7">
              <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-[#183153]">Obuna bo'ling</h3>
              <p className="mt-4 text-sm text-[#6b7280]">Muhandislik yangiliklarini elektron pochtangizga oling.</p>
              <form onSubmit={handleSubscribe}>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email manzilingiz"
                  className="mt-5 h-12 w-full border border-[#d8dee8] px-4 text-sm outline-none"
                />
                <button type="submit" className="mt-4 h-12 w-full bg-[#183153] text-sm font-semibold uppercase text-white transition hover:bg-[#102540]">
                  Yuborish
                </button>
              </form>
              {subStatus.msg && (
                <p className={`mt-3 text-xs ${subStatus.type === 'success' ? 'text-green-600' : 'text-red-500'}`}>
                  {subStatus.msg}
                </p>
              )}
            </div>
          </aside>
        </section>

        {/* Paginated Grid */}
        <section className="mt-14">
          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
            {paginatedNews.map((item) => <NewsCard key={item.id} item={item} />)}
          </div>
          {/* Pagination UI logic here (similar to Projects page) */}
        </section>
      </div>
    </main>
  );
}