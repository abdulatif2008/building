import React, { useState } from "react";
import {
  HiOutlinePhone,
  HiOutlineEnvelope,
  HiOutlineMapPin,
  HiOutlinePaperAirplane,
  HiOutlineChevronDown,
  HiOutlineArrowTopRightOnSquare,
} from "react-icons/hi2";

const contactItems = [
  {
    icon: HiOutlinePhone,
    label: "Telefon raqam",
    title: "+998 71 123 45 67",
    text: "Dush-Shan: 09:00 - 18:00",
  },
  {
    icon: HiOutlineEnvelope,
    label: "Elektron pochta",
    title: "info@struktura.uz",
    text: "Sizga 24 soat ichida javob beramiz",
  },
  {
    icon: HiOutlineMapPin,
    label: "Ofis manzili",
    title: "Toshkent sh., Chilonzor tumani, Bunyodkor ko'chasi, 42-uy",
    text: "Mo'ljal: Novza metrosi",
  },
];

export default function Contact() {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    subject: "Loyiha boshqaruvi",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted:", form);
  };

  return (
    <main className="bg-[#f5f6f8] px-4 py-10 sm:px-6 md:px-8 md:py-14">
      <div className="mx-auto max-w-[1200px]">
        <section>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#183153]">
            Bog'lanish
          </p>

          <h1 className="max-w-4xl text-4xl font-bold leading-tight text-[#0f2a4d] sm:text-5xl md:text-6xl">
            Biz bilan bog'lanish
          </h1>

          <p className="mt-5 max-w-3xl text-[15px] leading-8 text-[#5f6b7a] sm:text-[17px] md:text-[18px]">
            Loyihangizni amalga oshirish uchun professional muhandislik
            yechimlari. Bizning mutaxassislarimiz sizga har qanday bosqichda
            yordam berishga tayyor.
          </p>
        </section>

        <section className="mt-12 grid gap-8 xl:grid-cols-[380px_minmax(0,1fr)]">
          <div className="bg-[#f0f2f5] p-6 sm:p-8">
            <div className="space-y-7">
              {contactItems.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded bg-[#183153] text-white">
                      <Icon className="text-[20px]" />
                    </div>

                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6f7b8b]">
                        {item.label}
                      </p>

                      <h3 className="mt-2 text-[18px] font-semibold leading-8 text-[#183153]">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-sm leading-7 text-[#6b7280]">
                        {item.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)] sm:p-8 md:p-10">
            <h2 className="text-3xl font-semibold text-[#183153] sm:text-4xl">
              Xabar yuborish
            </h2>

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5f6b7a]">
                    To'liq ismingiz
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Ism Sharif"
                    className="h-12 w-full border border-[#e2e8f0] bg-[#f5f6f8] px-4 text-sm text-[#111827] outline-none placeholder:text-[#9ca3af] focus:border-[#c6d0df]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5f6b7a]">
                    Telefon raqamingiz
                  </label>
                  <input
                    type="text"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+998"
                    className="h-12 w-full border border-[#e2e8f0] bg-[#f5f6f8] px-4 text-sm text-[#111827] outline-none placeholder:text-[#9ca3af] focus:border-[#c6d0df]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5f6b7a]">
                  Mavzu
                </label>

                <div className="relative">
                  <select
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    className="h-12 w-full appearance-none border border-[#e2e8f0] bg-[#f5f6f8] px-4 pr-10 text-sm text-[#111827] outline-none focus:border-[#c6d0df]"
                  >
                    <option>Loyiha boshqaruvi</option>
                    <option>Texnik nazorat</option>
                    <option>Arxitektura</option>
                    <option>Konsultatsiya</option>
                  </select>

                  <HiOutlineChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#6b7280]" />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5f6b7a]">
                  Xabaringiz
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Sizni qanday yordam bera olamiz?"
                  rows={6}
                  className="w-full resize-none border border-[#e2e8f0] bg-[#f5f6f8] px-4 py-4 text-sm text-[#111827] outline-none placeholder:text-[#9ca3af] focus:border-[#c6d0df]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex h-12 w-full items-center justify-center gap-3 bg-[#183153] px-6 text-sm font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#102540]"
              >
                <HiOutlinePaperAirplane className="text-[18px]" />
                Xabarni yuborish
              </button>
            </form>
          </div>
        </section>

        <section className="mt-14 overflow-hidden">
          <div className="relative h-[320px] sm:h-[420px] md:h-[500px]">
            <img
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1600&q=80"
              alt="Map"
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-[#183153]/10" />

            <div className="absolute bottom-6 left-6 max-w-[320px] bg-[#0f2a4d] p-6 text-white shadow-[0_20px_50px_rgba(15,23,42,0.2)] sm:bottom-8 sm:left-8 sm:p-7">
              <h3 className="text-2xl font-semibold">Bizning Manzil</h3>

              <p className="mt-4 text-[15px] leading-8 text-white/80">
                Toshkent shahri, Chilonzor tumani, Bunyodkor shoh ko'chasi, 42.
                Bizning ofisimizga tashrif buyuring.
              </p>

              <button
                type="button"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-white"
              >
                Yo'nalishni ko'rish
                <HiOutlineArrowTopRightOnSquare className="text-base" />
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}