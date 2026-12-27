export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0b0908] py-8">
      <div className="container flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <div className="font-black tracking-wide">KOPIAN<span className="text-[#d59a58]">.SPACE</span><p className="mt-1 text-xs text-[#a99a88]">Ngopi. Santai. Bahagia.</p></div>
        <div className="text-xs text-[#a99a88]">© {new Date().getFullYear()} Kopian Space. Informasi dapat berubah.</div>
        <a className="text-sm text-[#d59a58]" href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram ↗</a>
      </div>
    </footer>
  );
}
