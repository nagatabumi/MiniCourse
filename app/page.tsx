export default function Page() {
  return (
    <main className="min-h-screen bg-white">
      {/* ===== Navigation Bar ===== */}
      <nav className="sticky top-0 flex items-center justify-between bg-white px-6 py-4 shadow-sm">
        {/* Logo */}
        <h1 className="text-xl font-bold text-rose-600">Modiste</h1>

        {/* Menu + Tombol Login */}
        <div className="flex items-center gap-6">
          <a href="#home" className="text-sm text-gray-600 hover:text-rose-600">
            Home
          </a>
          <a href="#catalog" className="text-sm text-gray-600 hover:text-rose-600">
            Courses
          </a>
          <button className="rounded-full bg-rose-600 px-4 py-2 text-sm text-white hover:bg-rose-700">
            Login
          </button>
        </div>
      </nav>

      {/* ===== Hero Section ===== */}
      <section id="home" className="bg-rose-50 px-6 py-16 text-center">
        <h2 className="text-3xl font-bold text-gray-800">
          Wujudkan Gaya Impianmu Lewat Kursus Fashion
        </h2>
        <p className="mt-3 text-gray-600">
          Belajar mendesain, memotong pola, hingga menata gaya personal.
        </p>
        <button className="mt-6 rounded-full bg-rose-600 px-6 py-3 text-white hover:bg-rose-700">
          Jelajahi Kursus
        </button>
      </section>

      {/* ===== Catalog Section ===== */}
      <section id="catalog" className="px-6 py-16">
        <h2 className="mb-8 text-center text-2xl font-bold text-gray-800">
          Kursus Pilihan
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Card 1 */}
          <div className="rounded-xl bg-white p-4 shadow-md hover:shadow-xl">
            <img
              src="https://picsum.photos/seed/pattern-cutting/400/300"
              alt="Pattern Cutting Dasar"
              className="mb-4 h-40 w-full rounded-lg object-cover"
            />
            <span className="mb-2 inline-block rounded-full bg-rose-100 px-3 py-1 text-xs text-rose-700">
              Populer
            </span>
            <h3 className="mb-1 text-lg font-bold text-gray-800">
              Pattern Cutting Dasar
            </h3>
            <p className="mb-3 text-sm text-gray-500">
              Belajar membuat pola busana dari nol untuk pemula.
            </p>
            <p className="mb-3 text-xl font-bold text-rose-600">Rp 350.000</p>
            <button className="w-full rounded-full bg-rose-600 py-2 text-sm text-white hover:bg-rose-700">
              Beli / Ikuti
            </button>
          </div>

          {/* Card 2 */}
          <div className="rounded-xl bg-white p-4 shadow-md hover:shadow-xl">
            <img
              src="https://picsum.photos/seed/fashion-illustration/400/300"
              alt="Ilustrasi Fashion Digital"
              className="mb-4 h-40 w-full rounded-lg object-cover"
            />
            <span className="mb-2 inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs text-emerald-700">
              Beginner
            </span>
            <h3 className="mb-1 text-lg font-bold text-gray-800">
              Ilustrasi Fashion Digital
            </h3>
            <p className="mb-3 text-sm text-gray-500">
              Menggambar sketsa busana secara digital dengan mudah.
            </p>
            <p className="mb-3 text-xl font-bold text-rose-600">Rp 275.000</p>
            <button className="w-full rounded-full bg-rose-600 py-2 text-sm text-white hover:bg-rose-700">
              Beli / Ikuti
            </button>
          </div>

          {/* Card 3 */}
          <div className="rounded-xl bg-white p-4 shadow-md hover:shadow-xl">
            <img
              src="https://picsum.photos/seed/personal-styling/400/300"
              alt="Personal Styling & Wardrobe"
              className="mb-4 h-40 w-full rounded-lg object-cover"
            />
            <span className="mb-2 inline-block rounded-full bg-amber-100 px-3 py-1 text-xs text-amber-700">
              Best Seller
            </span>
            <h3 className="mb-1 text-lg font-bold text-gray-800">
              Personal Styling & Wardrobe
            </h3>
            <p className="mb-3 text-sm text-gray-500">
              Menata gaya personal lewat warna dan siluet pakaian.
            </p>
            <p className="mb-3 text-xl font-bold text-rose-600">Rp 420.000</p>
            <button className="w-full rounded-full bg-rose-600 py-2 text-sm text-white hover:bg-rose-700">
              Beli / Ikuti
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
