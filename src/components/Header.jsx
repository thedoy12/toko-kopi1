export default function Header() {
  return (
    <header className="flex justify-center py-10 bg-[#808080]">
      <nav className="relative flex items-center justify-between w-[90%] max-w-5xl bg-[#4a3327] text-white rounded-full px-6 py-3">
        {/* Left Menu */}
        <ul className="flex gap-35 text-sm font-semibold w-1/3 justify-center">
          <li>
            <a href="/" className="hover:text-[#b48b57] cursor-pointer">ABOUT</a>
          </li>
          <li>
            <a href="/menu" className="hover:text-[#b48b57] cursor-pointer">MENU</a>
          </li>
        </ul>

        {/* Logo (di tengah) */}
        <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-full p-2 border-4 border-[#2d1a10] z-10">
          <img
            src="/barista1.png"
            alt="Logo"
            className="w-14 h-14 object-contain"
          />
        </div>

        {/* Right Menu */}
        <ul className="flex gap-35 text-sm font-semibold w-1/3 justify-center">
          <li>
            <a href="/lokasi" className="hover:text-[#b48b57] cursor-pointer">LOCATION</a>
          </li>
          <li>
            <a href="/gallery" className="hover:text-[#b48b57] cursor-pointer">GALLERY</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
