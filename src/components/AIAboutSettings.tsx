import React, { useState } from 'react';
import { 
  Info, 
  Tag, 
  FileText, 
  History, 
  Layers, 
  ShieldCheck, 
  Key, 
  Award, 
  CheckCircle2 
} from 'lucide-react';

export default function AIAboutSettings() {
  const [activeTab, setActiveTab] = useState<'info' | 'changelog' | 'license' | 'privacy' | 'terms'>('info');

  return (
    <div id="ai-about-settings-root" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col gap-5 text-slate-350">
      
      {/* Header section with branding */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-850 pb-4">
        <div className="flex items-center gap-3 select-none">
          <div className="p-2.5 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 rounded-xl">
            <Info className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="text-sm font-black text-slate-100 uppercase tracking-widest">NusantaraVision AI</h3>
            <p className="text-[10px] text-slate-500 mt-0.5">Sistem Integrasi Penyiaran & Produksi Sinematik Berbasis AI</p>
          </div>
        </div>

        {/* Badge block info */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[9.5px] font-mono bg-indigo-500/15 border border-indigo-500/30 text-indigo-400 px-2.5 py-0.5 rounded-full font-bold">
            Beta 0.1 RC-1
          </span>
          <span className="text-[9.5px] font-mono bg-slate-950 border border-slate-850 text-slate-500 px-2.5 py-0.5 rounded-full font-semibold">
            Build #2026-RC1
          </span>
        </div>
      </div>

      {/* Under-header horizontal sub-tabs */}
      <div className="flex flex-wrap gap-2.5 select-none border-b border-slate-850/50 pb-2">
        <button
          onClick={() => setActiveTab('info')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'info' 
              ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' 
              : 'hover:bg-slate-850/60 text-slate-400'
          }`}
        >
          <Award className="w-3.5 h-3.5" /> Tentang Aplikasi
        </button>

        <button
          onClick={() => setActiveTab('changelog')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'changelog' 
              ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' 
              : 'hover:bg-slate-850/60 text-slate-400'
          }`}
        >
          <History className="w-3.5 h-3.5" /> Riwayat Rilis (Changelog)
        </button>

        <button
          onClick={() => setActiveTab('license')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'license' 
              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
              : 'hover:bg-slate-850/60 text-slate-400'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5" /> Lisensi Pengguna
        </button>

        <button
          onClick={() => setActiveTab('privacy')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'privacy' 
              ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' 
              : 'hover:bg-slate-850/60 text-slate-400'
          }`}
        >
          <FileText className="w-3.5 h-3.5" /> Kebijakan Privasi
        </button>

        <button
          onClick={() => setActiveTab('terms')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'terms' 
              ? 'bg-rose-500/10 text-rose-450 border border-rose-500/20' 
              : 'hover:bg-slate-850/60 text-slate-400'
          }`}
        >
          <FileText className="w-3.5 h-3.5" /> Syarat & Ketentuan ToS
        </button>
      </div>

      {/* Main View Container */}
      <div className="text-xs leading-relaxed font-sans mt-1">
        
        {/* TAB 1: Tentang Aplikasi */}
        {activeTab === 'info' && (
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-bold text-slate-100 flex items-center gap-1.5">
              <span>Mengenal NusantaraVision AI Platform</span>
            </h4>
            <p className="text-slate-400 text-xs text-justify">
              <strong>NusantaraVision AI</strong> merupakan platform terintegrasi mutakhir untuk otomatisasi produksi audio-visual, penyuntingan sinematik, penyiaran digital, serta sulih suara (dubbing) berbasis kecerdasan buatan. Platform ini menggabungkan model bahasa terdepan (LLM), generator citra resolusi tinggi, sistem kamera presisi (B-spline keyframing), serta penjadwalan komputasi parallel multi-GPU untuk menyajikan alur kerja generasi konten ultra asinkron.
            </p>

            {/* Core Capability Specifications list */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mt-2">
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 flex flex-col gap-1">
                <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase">Integrasi Multi-Agent Hub</span>
                <span className="text-[11.5px] font-bold text-slate-200">Autonomous Task Collaboration</span>
                <p className="text-[10.5px] text-slate-500 mt-1">Mengoordinasikan 10 Agen Spesialis (Director, Story, Image, QA) untuk bekerja secara asinkron dalam satu antrean.</p>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 flex flex-col gap-1">
                <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase">Akurasi Tradisional & Lokalisasi</span>
                <span className="text-[11.5px] font-bold text-slate-200">Indonesian Regional Dialects AI</span>
                <p className="text-[10.5px] text-slate-500 mt-1">Mendukung modul sintesis dialek Nusantara (Jawa, Sunda, Melayu) untuk kemudahan sulih suara (dubbing) daerah.</p>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 flex flex-col gap-1">
                <span className="text-[10px] font-mono font-bold text-violet-400 uppercase">Arsitektur Hybrid GPU-Distributed</span>
                <span className="text-[11.5px] font-bold text-slate-200">Automated Pipeline Telemetry</span>
                <p className="text-[10.5px] text-slate-500 mt-1">Menawarkan visibilitas status cluster node komputasi, antrean render lokal, serta visualizer timeline multi-scene.</p>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 flex flex-col gap-1">
                <span className="text-[10px] font-mono font-bold text-amber-500 uppercase">Secure Sandbox & Provider Shield</span>
                <span className="text-[11.5px] font-bold text-slate-200">Universal Provider Controller</span>
                <p className="text-[10.5px] text-slate-500 mt-1">Menjamin keamanan API Keys tersimpan secara lokal dan otomatis menolak eksekusi jika kunci provider eksternal tidak aktif.</p>
              </div>
            </div>

            <div className="bg-slate-950/50 rounded-xl p-3 border border-slate-850 text-[11px] text-slate-400 font-sans mt-1">
              💡 <strong>Rekomendasi Operasional:</strong> Untuk performa maksimal di platform, direkomendasikan menggunakan peramban modern berbasis Chromium dengan resolusi layar minimal 1280x720 untuk mengakomodasi panel visualisasi bento-grid.
            </div>
          </div>
        )}

        {/* TAB 2: Changelog */}
        {activeTab === 'changelog' && (
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-bold text-slate-100">Linimasa Riwayat Rilis NusantaraVision AI</h4>
            
            <div className="flex flex-col gap-4 max-h-[380px] overflow-y-auto pr-1">
              
              <div className="border-l-2 border-indigo-500 pl-4 relative py-1">
                <div className="absolute w-2.5 h-2.5 bg-indigo-500 rounded-full -left-[6px] top-2" />
                <div className="flex items-center gap-2.5">
                  <span className="text-[11.5px] font-bold text-slate-200">Version 0.1-Beta-RC1 (Phase 14.0)</span>
                  <span className="text-[9px] bg-indigo-500/10 text-indigo-400 border border-indigo-500/25 px-1.5 py-0.2 rounded font-mono font-bold uppercase">Latest</span>
                </div>
                <span className="text-[10px] text-slate-500 block font-mono mt-0.5">Release Date: June 22, 2026</span>
                <ul className="list-disc pl-4 mt-2 text-[11px] text-slate-400 flex flex-col gap-1">
                  <li>Inisialisasi <strong>Sistem Multi-Agent AI</strong>: Orkestrasi terpusat untuk 10 agen sinematik asinkron.</li>
                  <li>Injeksi komponen <strong>Blackboard Shared Memory</strong>: Kolaborasi konteks antar modul cerita, promper, dan validator QA.</li>
                  <li>Pengembangan <strong>Task Dispatcher Queue</strong> dengan prioritas penjadwalan, dependencies, dan auto-healing.</li>
                  <li>Penyediaan menu feedback asinkron terintegrasi, laporan bug instan, dan tools diagnostik platform.</li>
                </ul>
              </div>

              <div className="border-l-2 border-slate-800 pl-4 relative py-1">
                <div className="absolute w-2.5 h-2.5 bg-slate-800 rounded-full -left-[6px] top-2" />
                <div className="flex items-center gap-2.5">
                  <span className="text-[11.5px] font-bold text-slate-300">Phase 11.2 s/d Phase 13.6</span>
                </div>
                <span className="text-[10px] text-slate-650 block font-mono mt-0.5">Internal Release Checkpoint</span>
                <ul className="list-disc pl-4 mt-2 text-[11px] text-slate-500 flex flex-col gap-1">
                  <li>Implementasi timeline editor multi-scene visualizer & keyframing interpolasi kamera linear / bezier.</li>
                  <li>Inkorporasi studio sulih suara (vocal TTS) bertenaga dialek lokal (Jav/Sun).</li>
                  <li>Penyediaan tab konfigurasi engine AI provider universal dengan testing koneksi real-time.</li>
                  <li>Fitur rendering antrean antarmuka parallel dan panel monitoring klaster telemetri node.</li>
                </ul>
              </div>

              <div className="border-l-2 border-slate-800 pl-4 relative py-1">
                <div className="absolute w-2.5 h-2.5 bg-slate-800 rounded-full -left-[6px] top-2" />
                <div className="flex items-center gap-2.5">
                  <span className="text-[11.5px] font-bold text-slate-400">Phase 1.0 s/d Phase 11.1</span>
                </div>
                <span className="text-[10px] text-slate-655 block font-mono mt-0.5">Foundational Milestones</span>
                <ul className="list-disc pl-4 mt-2 text-[11px] text-slate-500 flex flex-col gap-1">
                  <li>Pembangunan fondasi layout UI modern bertema gelap "Arcane High-Contrast slate".</li>
                  <li>Konsep rancangan awal Interactive Canvas, Asset manager lokal, dan integrasi ikonografi Lucide.</li>
                </ul>
              </div>

            </div>
          </div>
        )}

        {/* TAB 3: Lisensi Pengguna */}
        {activeTab === 'license' && (
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-bold text-slate-100 flex items-center gap-1.5">
              <span>NusantaraVision AI Platform Evaluation License</span>
            </h4>
            
            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-850 font-mono text-[10.5px] text-slate-400 leading-relaxed max-h-[300px] overflow-y-auto">
              <p className="font-bold text-slate-200 border-b border-slate-900 pb-2 mb-2">LISENSI EVALUASI BETA - VERSI 0.1</p>
              <p className="mb-2">Hak Cipta (c) 2026 PT NusantaraVision AI Internasional. Hak Cipta Dilindungi Undang-Undang.</p>
              <p className="mb-2">Izin dengan ini diberikan tanpa biaya kepada pihak penguji beta terdaftar yang ditunjuk secara resmi ("Penguji"), untuk memasang dan menguji perangkat lunak ini secara internal dalam kurun waktu masa uji coba terbatas (60 hari kalender sejak peluncuran Build pertama).</p>
              <p className="mb-2">PERANGKAT LUNAK INI DISEDIAKAN "APA ADANYA" (AS IS), TANPA JAMINAN APA PUN, BAIK TERSURAT MAUPUN TERSIRAT, TERMASUK NAMUN TIDAK TERBATAS PADA JAMINAN KELAYAKAN UNTUK TUJUAN TERTENTU ATAU KETIADAAN PELANGGARAN HAK CIPTA.</p>
              <p>Pemberitahuan lisensi ini harus disertakan pada semua salinan tiruan atau bagian besar dari arsitektur ekspor kode program ini.</p>
            </div>

            <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-lg text-emerald-400 text-[11px]">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Sistem deteksi lisensi lokal mengidentifikasi salinan ini sah untuk lingkungan pengujian Developer Sandbox.</span>
            </div>
          </div>
        )}

        {/* TAB 4: Kebijakan Privasi */}
        {activeTab === 'privacy' && (
          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-bold text-slate-100">Kebijakan Privasi Data Pengguna</h4>
            <p className="text-slate-400 text-xs text-justify">
              Privasi Anda adalah prioritas mutlak kami. Kami berkomitmen untuk menjamin kerahasiaan seluruh konfigurasi, berkas kerja, dan karsaript Anda di platform NusantaraVision AI. Berikut merupakan rangkuman protokol penanganan data privasi kami:
            </p>

            <ul className="list-disc pl-4 text-slate-400 text-xs flex flex-col gap-1.5 mt-1">
              <li>
                <strong>Pemberkasan Kunci API Klien (Offline Protection Shield):</strong> Semua Kunci API AI Provider eksternal (OpenAI, Gemini, dll) yang Anda input disimpan secara langsung di dalam peramban lokal (Local Storage) Anda. Kunci-kunci tersebut TIDAK PERNAH dikirimkan, diduplikasi, atau direkam ke dalam database pusat milik NusantaraVision AI.
              </li>
              <li>
                <strong>Data Workspace & Berkas Media:</strong> Gambar, teks naskah, dan audio instrumen yang terunggah di Asset Manager disimpan secara terenkripsi menggunakan sesi cookie sandboxed untuk menghindari bypass eksternal dari pihak ketiga yang tak berwenang.
              </li>
              <li>
                <strong>Log Telemetri:</strong> Laporan crash, statistik performa GPU, dan token komputasi dalam platform digunakan semata-mata untuk mengoptimalkan efisiensi asinkronus pipeline, dan akan dibersihkan secara terjadwal setiap kali terjadi log-out sesi.
              </li>
            </ul>

            <div className="bg-slate-950 p-3 rounded-lg border border-slate-850 text-slate-500 italic text-[11px] mt-2">
              Terakhir diperbarui: 22 Juni 2026. Untuk pertanyaan lebih lanjut terkait kepatuhan perlindungan data pribadi dan GDPR Nusantara, hubungi sekretariat data privacy kami di dpo@nusantaravision.ai.
            </div>
          </div>
        )}

        {/* TAB 5: Syarat & Ketentuan ToS */}
        {activeTab === 'terms' && (
          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-bold text-slate-100">Syarat dan Ketentuan Layanan (Terms of Service)</h4>
            <p className="text-slate-400 text-xs text-justify">
              Dengan mengakses, mendaftar, atau menggunakan sarana produksi dalam ekosistem NusantaraVision AI Beta, Anda menyatakan setuju untuk terikat secara hukum pada syarat-syarat berikut:
            </p>

            <ul className="list-decimal pl-4 text-slate-400 text-xs flex flex-col gap-1.5 mt-1">
              <li>
                <strong>Penggunaan yang Diizinkan:</strong> Anda dilarang menggunakan platform ini untuk menyintesis konten ilegal, ujaran kebencian, materi kekerasan ekstrem, atau segala bentuk manipulasi video/audio yang merugikan kedaulatan individu atau institusi.
              </li>
              <li>
                <strong>Pemanfaatan Kuota & Batas Komputasi:</strong> Layanan Beta ini menyediakan alokasi simulated cluster node bersama secara cuma-cuma demi evaluasi antar-agen. Penggunaan bot skrip massal, serangan denial-of-service (DoS), atau pemerasan paksa token GPU di luar batas akal sehat dilarang keras.
              </li>
              <li>
                <strong>Ketiadaan Jaminan:</strong> Hasil generate naskah, gambar, dan vokal sulih suara sepenuhnya merupakan tanggung jawab pengguna. NusantaraVision tidak bertanggung jawab atas kerugian finansial atau materi visual apa pun akibat ketidaksesuaian output AI terhadap ekspektasi produksi Anda.
              </li>
            </ul>

            <div className="bg-slate-950 p-3 rounded-lg border border-slate-850 text-slate-500 italic text-[11px] mt-2">
              Layanan ini tunduk pada kedaulatan regulasi hukum Republik Indonesia dan badan otoritas perlindungan siber nasional. Penggunaan di luar peruntukan akan ditindaklanjuti secara kooperatif.
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
