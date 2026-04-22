import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  HiOutlineMagnifyingGlass,
  HiOutlineMapPin,
  HiOutlineArrowRight,
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
} from "react-icons/hi2";

const ITEMS_PER_PAGE = 6;

const statusClasses = {
  Yakunlangan: "bg-white/90 text-[#1E3A8A]",
  "Qurilish jarayonida": "bg-white/90 text-[#7c5a00]",
};

// Sub-component for individual project cards
function ProjectCard({ project }) {
  return (
    <div className="group overflow-hidden border border-[#e8ebf0] bg-white shadow-[0_8px_24px_rgba(15,23,42,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,23,42,0.08)]">
      <div className="relative overflow-hidden">
        <img
          src={project.image} // Django returns full URL via Serializer
          alt={project.title}
          className="h-[190px] w-full object-cover transition duration-500 group-hover:scale-105 sm:h-[210px]"
        />
        <span className="absolute left-3 top-3 bg-[#183153] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white">
          {project.category}
        </span>
        <span
          className={`absolute bottom-3 right-3 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] ${
            statusClasses[project.status] || "bg-white/90 text-gray-600"
          }`}
        >
          {project.status}
        </span>
      </div>

      <div className="p-4 sm:p-5">
        <h3 className="text-[18px] font-semibold leading-7 text-[#111827]">
          {project.title}
        </h3>
        <div className="mt-2 flex items-start gap-2 text-sm text-[#6b7280]">
          <HiOutlineMapPin className="mt-[2px] shrink-0 text-[16px]" />
          <p>{project.location}</p>
        </div>
        <div className="mt-5 flex items-center justify-between gap-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8b95a7]">
            Loyiha ID: {project.code}
          </p>
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#183153] transition hover:bg-[#eef3fb]"
          >
            <HiOutlineArrowRight className="text-lg" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [categories, setCategories] = useState(["Barchasi"]);
  const [activeCategory, setActiveCategory] = useState("Barchasi");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);

  // 1. Fetch Categories from Backend on Mount
  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/categories/")
      .then(res => {
        const catNames = res.data.map(c => c.name);
        setCategories(["Barchasi", ...catNames]);
      })
      .catch(err => console.error("Kategoriyalarni yuklashda xatolik:", err));
  }, []);

  // 2. Fetch Projects (with Search and Filter)
  useEffect(() => {
    setLoading(true);
    let url = `http://127.0.0.1:8000/api/projects/?search=${searchTerm}`;
    
    if (activeCategory !== "Barchasi") {
      url += `&category__name=${activeCategory}`;
    }

    axios.get(url)
      .then(res => {
        setProjects(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Loyihalarni yuklashda xatolik:", err);
        setLoading(false);
      });
  }, [activeCategory, searchTerm]);

  // Frontend Pagination Logic
  const totalPages = Math.ceil(projects.length / ITEMS_PER_PAGE);
  const paginatedProjects = projects.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setCurrentPage(1);
  };

  const renderPagination = () => {
    if (totalPages <= 1) return null;
    return (
      <div className="mt-10 flex items-center justify-center gap-2">
        <button
          onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
          disabled={currentPage === 1}
          className="inline-flex h-9 w-9 items-center justify-center rounded border border-[#d9dee7] disabled:opacity-50"
        >
          <HiOutlineChevronLeft />
        </button>
        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i + 1}
            onClick={() => setCurrentPage(i + 1)}
            className={`inline-flex h-9 min-w-[36px] items-center justify-center rounded text-sm font-medium ${
              currentPage === i + 1 ? "bg-[#183153] text-white" : "text-[#4b5563]"
            }`}
          >
            {i + 1}
          </button>
        ))}
        <button
          onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
          disabled={currentPage === totalPages}
          className="inline-flex h-9 w-9 items-center justify-center rounded border border-[#d9dee7] disabled:opacity-50"
        >
          <HiOutlineChevronRight />
        </button>
      </div>
    );
  };

  return (
    <main className="bg-[#f5f6f8] px-4 py-10 sm:px-6 md:px-8 md:py-14">
      <div className="mx-auto max-w-[1200px]">
        {/* Header Section */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#183153]">Portfel</p>
            <h1 className="text-4xl font-bold leading-tight text-[#111827] sm:text-5xl">Obyektlar</h1>
            <p className="mt-4 max-w-xl text-sm leading-7 text-[#6b7280] sm:text-base">
              Bizning muhandislik yechimlarimiz asosida barpo etilgan sanoat majmualari va zamonaviy binolar.
            </p>
          </div>

          {/* Search Box */}
          <div className="w-full lg:max-w-[360px]">
            <div className="relative">
              <HiOutlineMagnifyingGlass className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9ca3af]" />
              <input
                type="text"
                placeholder="Loyiha nomini qidiring..."
                className="h-11 w-full border border-[#eceff4] bg-white pl-11 pr-4 text-sm outline-none focus:border-[#cfd8e7]"
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
              />
            </div>
          </div>
        </div>

        {/* Category Filters */}
        <div className="mt-8 flex flex-wrap gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                activeCategory === cat ? "bg-[#183153] text-white" : "bg-[#e9edf3] text-[#4b5563]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {loading ? (
            [...Array(6)].map((_, i) => (
              <div key={i} className="h-[350px] animate-pulse bg-gray-200" />
            ))
          ) : paginatedProjects.length > 0 ? (
            paginatedProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))
          ) : (
            <div className="col-span-full border border-dashed border-[#d6dde8] bg-white py-16 text-center">
              <h3 className="text-xl font-semibold text-[#183153]">Natija topilmadi</h3>
              <p className="text-sm text-[#6b7280]">Qidiruv so'zini yoki kategoriyani o'zgartirib ko'ring.</p>
            </div>
          )}
        </div>

        {renderPagination()}
      </div>
    </main>
  );
}