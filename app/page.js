"use client"
import { useState, useEffect } from "react"

export default function Home() {

  const [referral, setReferral] = useState(0)
  const [income, setIncome] = useState(0)
  const [time, setTime] = useState("")

  useEffect(() => {
    const end = new Date()
    end.setHours(end.getHours() + 12)

    const interval = setInterval(() => {
      const now = new Date()
      const diff = end - now

      if (diff <= 0) return

      const h = Math.floor(diff / 1000 / 60 / 60)
      const m = Math.floor(diff / 1000 / 60) % 60
      const s = Math.floor(diff / 1000) % 60

      setTime(`${h}j ${m}m ${s}d`)
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const hitung = () => {
    const hasil = referral * 25000
    setIncome(hasil)
  }

  return (
    <main className="bg-gray-50 text-gray-800">

      {/* HERO */}
      <section className="bg-red-600 text-white py-20 text-center px-4">

        <h1 className="text-4xl font-bold mb-4">
          Cuan dari Belanja Online
        </h1>

        <p className="text-lg mb-4">
          Dapatkan cashback dan komisi hanya dengan belanja seperti biasa.
        </p>

        <p className="font-semibold mb-2">
          Gunakan Kode Referral: ZF1059
        </p>

        <p className="text-yellow-200 mb-6">
          Promo berakhir dalam: {time}
        </p>

        <a
          href="https://s.movaofficial.com/x3cKrOWhFW"
          className="bg-white text-red-600 px-8 py-4 rounded-xl font-bold text-lg shadow-lg"
        >
          🔥 Daftar dengan Kode ZF1059
        </a>

      </section>


      {/* ABOUT */}
      <section className="py-16 text-center max-w-4xl mx-auto px-4">

        <h2 className="text-3xl font-bold mb-6">
          Apa Itu MOVA?
        </h2>

        <p className="text-lg text-gray-600">
          MOVA adalah platform yang memungkinkan kamu mendapatkan
          cashback dan komisi dari marketplace populer seperti
          Shopee, TikTok Shop, Lazada dan lainnya hanya dengan
          menggunakan link khusus saat berbelanja.
        </p>

      </section>


      {/* BENEFITS */}
      <section className="py-16 bg-white">

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-4">

          <div className="p-6 shadow rounded-xl">
            <h3 className="font-bold text-xl mb-3">
              Tanpa Modal
            </h3>
            <p>
              Tidak perlu stok barang atau investasi besar.
            </p>
          </div>

          <div className="p-6 shadow rounded-xl">
            <h3 className="font-bold text-xl mb-3">
              Cashback Belanja
            </h3>
            <p>
              Setiap transaksi bisa mendapatkan cashback.
            </p>
          </div>

          <div className="p-6 shadow rounded-xl">
            <h3 className="font-bold text-xl mb-3">
              Komisi Referral
            </h3>
            <p>
              Ajak teman dan dapatkan komisi dari aktivitas mereka.
            </p>
          </div>

        </div>

      </section>


      {/* SIMULASI */}
      <section className="py-16 text-center bg-gray-100 px-4">

        <h2 className="text-3xl font-bold mb-6">
          Simulasi Penghasilan MOVA
        </h2>

        <p className="mb-4">
          Masukkan jumlah teman yang berhasil Anda ajak
        </p>

        <input
          type="number"
          placeholder="Jumlah referral"
          className="border p-3 rounded-xl w-60"
          onChange={(e) => setReferral(e.target.value)}
        />

        <br />

        <button
          onClick={hitung}
          className="mt-4 bg-red-600 text-white px-6 py-3 rounded-xl"
        >
          Hitung
        </button>

        {income > 0 && (
          <p className="mt-6 text-xl font-bold text-red-600">
            Potensi Komisi: Rp {income.toLocaleString()}
          </p>
        )}

      </section>


      {/* TESTIMONI */}
      <section className="py-16 px-4">

        <h2 className="text-3xl font-bold text-center mb-12">
          Testimoni Member
        </h2>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">

          <div className="p-6 shadow rounded-xl bg-white">
            ⭐ "Awalnya coba-coba, sekarang sudah dapat cashback tiap belanja."
            <p className="mt-3 font-semibold">Andi - Jakarta</p>
          </div>

          <div className="p-6 shadow rounded-xl bg-white">
            ⭐ "Dari referral saja sudah dapat penghasilan tambahan."
            <p className="mt-3 font-semibold">Rina - Bandung</p>
          </div>

          <div className="p-6 shadow rounded-xl bg-white">
            ⭐ "Aplikasinya simpel, tinggal share link."
            <p className="mt-3 font-semibold">Dedi - Surabaya</p>
          </div>

        </div>

      </section>


      {/* CTA */}
      <section className="bg-red-600 text-white text-center py-16">

        <h2 className="text-3xl font-bold mb-4">
          Mulai Sekarang
        </h2>

        <p className="mb-6">
          Gabung sekarang dan mulai menghasilkan dari belanja online.
        </p>

        <a
          href="https://s.movaofficial.com/x3cKrOWhFW"
          className="bg-white text-red-600 px-8 py-4 rounded-xl font-bold text-lg"
        >
          Gabung Sekarang
        </a>

      </section>


      {/* WHATSAPP */}
      <a
        href="https://wa.me/6282152414449?text=Halo%20saya%20ingin%20tanya%20tentang%20MOVA"
        className="fixed bottom-6 right-6 bg-green-500 text-white px-5 py-3 rounded-full shadow-lg"
      >
        💬 Tanya WhatsApp
      </a>


      {/* FOOTER */}
      <footer className="text-center py-6 text-gray-500">
        © 2026 MOVA Partner - Referral ZF1059
      </footer>

    </main>
  )
}