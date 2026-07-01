import React from "react";

/**
 * Header
 * Menampilkan judul aplikasi dan jumlah todo yang belum selesai.
 * Props:
 *  - remainingCount (number): jumlah todo yang belum selesai
 */
function Header({ remainingCount }) {
  return (
    <header className="bg-[#22333B] rounded-2xl px-6 py-5 mb-6 shadow-md">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <p className="text-[#D9A441] text-xs tracking-[0.2em] uppercase font-semibold mb-1">
            Daftar Kerjaan Hari Ini
          </p>
          <h1 className="text-[#EEF2E6] font-serif text-2xl sm:text-3xl font-bold">
            Focus List
          </h1>
        </div>

        <div className="bg-[#EEF2E6] text-[#22333B] rounded-full px-4 py-2 flex items-center gap-2 shadow-inner">
          <span className="font-bold text-lg leading-none">{remainingCount}</span>
          <span className="text-xs font-medium">
            {remainingCount === 1 ? "tugas tersisa" : "tugas tersisa"}
          </span>
        </div>
      </div>
    </header>
  );
}

export default Header;
