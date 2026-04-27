import React, { useState, useEffect } from "react";

// ================= IMPORT GAMBAR =================
import BgHero from '../../assets/images/bg1.jpeg';
import BgMemories from '../../assets/images/bg2.jpeg';
import BgWildcard from '../../assets/images/bg3.jpeg';

// Foto untuk Carousel
import Photo1 from '../../assets/images/bg4.jpeg';
import Photo2 from '../../assets/images/bg5.jpeg';
import Photo3 from '../../assets/images/bg6.jpeg';
import Photo4 from '../../assets/images/bg7.jpeg';
import Photo5 from '../../assets/images/bg8.jpeg';
import Photo6 from '../../assets/images/bg9.jpeg';

export const LandingPage = () => {
  // ================= STATE =================
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState("Klik tombol di bawah buat ambil kartu pertama kita!");
  const [isFlipping, setIsFlipping] = useState(false);
  const [modalImage, setModalImage] = useState(null);

  // ================= DATA MEMORI (CAROUSEL SCRAPBOOK) =================
  const anniversarySlideSets = [
    {
      id: 1,
      leftNumber: "28",
      rightNumber: "10",
      mainTextCalligraphy: "Kita",
      mainTextSubtitle: "Tangkapan memori yang gaakan aku pernah lupa. Lucu banget ya kita dutt",
      photos: [
        { id: 11, src: Photo1, labelText: "1st photobox" }, 
        { id: 12, src: Photo2, labelText: "gelang couple ><" }, 
        { id: 13, src: Photo3, labelText: "kondangan pertama" }, 
      ],
      madeByText: "dipersembahkan oleh Apup untuk Distuy",
    },
    {
      id: 2,
      leftNumber: "",
      rightNumber: "",
      mainTextCalligraphy: "Kamu",
      mainTextSubtitle: "Sumber bahagiaku selama 6 bulan ini. Dan semoga selama-lamanya :)",
      photos: [
        { id: 21, src: Photo4, labelText: "basooo :D" },
        { id: 22, src: Photo5, labelText: "FOTO FAVORITKU" },
        { id: 23, src: Photo6, labelText: "SEMOGA SEGERA SIDANG AAMIIN" }, // Menggunakan Photo1 lagi untuk mengisi slot kosong
      ],
      madeByText: "dipersembahkan oleh Apup untuk Distuy",
    }
  ];

  // ================= DATA WILD CARD (PERTANYAAN) =================
  const wildCardQuestions = [
    "Apa hal yg paling kamu kangenin dari aku?",
    "Momen apa di 6 bulan ini yg bikin kamu mikir, 'Beruntung banget punya dia'?",
    "Kalau hubungan kita itu lagu, kira-kira lagu apa?",
    "Coba sebutin 3 hal random dari aku yang bikin kamu ketawa!",
    "Kapan pertama kali kamu ngerasa 'sayang banget' sama aku?",
    "Sifat aku apa yg paling bikin kamu kaget pas awal kita deket?",
    "Coba tiruin ekspresi wajah aku pas lagi ngambek!",
    "Apa makanan favorit yg pernah kita makan berdua?",
    "Kalau kita dapet tiket liburan gratis ke mana aja, kamu mau kita ke mana?",
    "Kebiasaan aneh aku apa yang diem-diem kamu suka?",
    "Kalau aku jadi hewan, aku cocoknya jadi hewan apa dan kenapa?",
    "Siapa yang lebih sering ngucapin kangen duluan?",
    "Deskripsiin hubungan kita dalam 3 kata dong!",
    "Apa hal kecil dari aku yg selalu sukses bikin kamu senyum?",
    "Momen paling konyol/lucu yg pernah kita alamin bareng?",
    "Ingat nggak baju apa yang aku pakai pas kencan/jalan pertama kita?",
    "Apa hal yg pengen banget kita lakuin bareng tapi belum kesampaian?",
    "Kalau kita tiba-tiba kejebak di pulau terpencil, apa yg bakal kita lakuin pertama kali?",
    "Menurut kamu, siapa yang lebih manja di antara kita berdua?",
    "Apa panggilan kesayangan baru yang lucu buat kita?",
    "Hal apa dari aku yang bikin kamu paling bangga?",
    "Kalau kisah kita dibikin film, judulnya kira-kira apa?"
  ];

  // ================= FUNGSI HANDLER =================
  const nextSlide = () => setCurrentSlideIndex((prev) => (prev === anniversarySlideSets.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setCurrentSlideIndex((prev) => (prev === 0 ? anniversarySlideSets.length - 1 : prev - 1));

  const drawCard = () => {
    setIsFlipping(true);
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * wildCardQuestions.length);
      setCurrentQuestion(wildCardQuestions[randomIndex]);
      setIsFlipping(false);
    }, 400); 
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = "auto"; };
  }, []);

  return (
    <>
      <style>
        {`
          .hide-scrollbar::-webkit-scrollbar { display: none !important; }
          .hide-scrollbar { -ms-overflow-style: none !important; scrollbar-width: none !important; }
          @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
          .animate-fade-in { animation: fadeIn 0.5s ease-in-out; }
          
          /* Animasi khusus buat kartu */
          @keyframes flipIn {
            0% { transform: scale(0.9) rotateY(-90deg); opacity: 0; }
            100% { transform: scale(1) rotateY(0); opacity: 1; }
          }
          .animate-flip { animation: flipIn 0.4s ease-out forwards; }
          .font-romantic { font-family: 'Georgia', serif; }
          .font-script { font-family: 'Times New Roman', serif; font-weight: normal; font-style: italic; }
        `}
      </style>

      {/* ================= MODAL GAMBAR ================= */}
      {modalImage && (
        <div className="fixed inset-0 z-[10000] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in" onClick={() => setModalImage(null)}>
          <button className="absolute top-6 right-6 text-white bg-white/10 hover:bg-red-500 rounded-full p-2 transition">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6 sm:w-8 sm:h-8"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
          <img src={modalImage} alt="Preview Detail" className="max-w-full max-h-[90vh] object-contain rounded-xl shadow-2xl border border-pink-300/30 cursor-default" onClick={(e) => e.stopPropagation()} />
        </div>
      )}

      {/* Kontainer Utama */}
      <div className="fixed inset-0 z-[9999] h-screen w-screen overflow-y-auto overflow-x-hidden hide-scrollbar snap-y snap-mandatory bg-rose-950 text-white scroll-smooth">

        {/* ================= SECTION 1: HERO ================= */}
        <section className="h-screen w-full snap-start snap-always relative isolate flex items-center justify-center overflow-hidden shrink-0">
          <img className="absolute inset-0 w-full h-full object-cover z-0 opacity-40" alt="Hero Background" src={BgHero} />
          <div className="absolute inset-0 bg-gradient-to-b from-rose-950/40 via-transparent to-rose-950/80 z-10"></div>
          
          <div className="relative z-20 text-center px-6 max-w-4xl flex flex-col items-center">
            <div className="inline-block px-5 py-2 mb-6 rounded-full bg-white/10 backdrop-blur-md border border-pink-200/30 text-sm font-semibold tracking-widest uppercase shadow-md animate-fade-in text-pink-200">
              6 Months of Us
            </div>
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-romantic font-bold mb-4 leading-tight drop-shadow-xl text-pink-100">
              Happy 1/2 Anniversary,<br/> <span className="text-pink-400">DUYYYYYY!</span>
            </h1>
            <p className="text-lg sm:text-2xl text-pink-50 max-w-2xl leading-relaxed drop-shadow-md mt-4">
              Setengah tahun bareng-bareng. Udah setengah tahun juga kita udah tumbuh bersama. AYAYU BBABYY :3
            </p>
            
            <div className="mt-12 flex items-center gap-2 text-sm font-semibold tracking-widest text-pink-300 animate-bounce">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" />
              </svg>
              Scroll buat lihat memori kita
            </div>
          </div>
        </section>

        {/* ================= SECTION 2: CAROUSEL SCRAPBOOK (DIUPDATE) ================= */}
        <section className="h-screen w-full snap-start snap-always relative isolate flex items-center justify-center overflow-hidden shrink-0 bg-rose-950">
          <img className="absolute inset-0 w-full h-full object-cover z-0 opacity-20 blur-sm" alt="Memories" src={BgMemories} />
          <div className="absolute inset-0 bg-black/50 z-10"></div>

          <div className="relative z-20 w-full h-full max-w-screen-2xl mx-auto px-4 sm:px-10 flex items-center justify-center">
            
            {/* Tombol Kiri */}
            <button onClick={prevSlide} className="absolute left-2 sm:left-6 z-50 p-2 sm:p-4 text-rose-200 hover:text-white transition-colors bg-white/10 hover:bg-rose-600/50 rounded-full backdrop-blur-md shadow-lg">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-6 h-6 sm:w-10 sm:h-10"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>
            </button>

            {/* Layout Box Putih Scrapbook */}
            <div 
              key={anniversarySlideSets[currentSlideIndex].id}
              className="bg-white border-[16px] md:border-[32px] border-rose-950 w-full max-w-6xl h-[85vh] md:h-auto md:aspect-[16/9] shadow-2xl p-6 md:p-12 flex flex-col justify-between animate-fade-in text-rose-950 overflow-y-auto md:overflow-visible hide-scrollbar"
            >
              
              {/* === HEADER (Judul yang sudah dirapikan) === */}
              <div className="flex items-center justify-between w-full mb-6 md:mb-10">
                <div className="text-sm md:text-xl font-bold opacity-70 w-8 md:w-12">{anniversarySlideSets[currentSlideIndex].leftNumber}</div>
                
                <div className="flex flex-col items-center text-center flex-1">
                  <span className="font-script text-6xl md:text-[7rem] text-rose-950/80 leading-none">{anniversarySlideSets[currentSlideIndex].mainTextCalligraphy}</span>
                  <span className="font-romantic text-xs md:text-2xl font-bold text-rose-950 mt-2 md:mt-4 text-center px-4">{anniversarySlideSets[currentSlideIndex].mainTextSubtitle}</span>
                </div>
                
                <div className="text-sm md:text-xl font-bold opacity-70 w-8 md:w-12 text-right">{anniversarySlideSets[currentSlideIndex].rightNumber}</div>
              </div>

              {/* === GRID GAMBAR (3 Kotak Sejajar) === */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 w-full flex-grow place-items-center">
                {anniversarySlideSets[currentSlideIndex].photos.map((photo, index) => (
                  <div key={photo.id} className={`relative group w-full max-w-[240px] md:max-w-xs ${index === 1 ? 'md:mt-16' : ''}`}>
                    {/* Bingkai Foto */}
                    <div 
                      className="border-4 border-rose-950 w-full aspect-[4/5] p-2 md:p-3 shadow-lg bg-white cursor-pointer hover:scale-105 transition-transform duration-300 flex flex-col justify-center items-center"
                      onClick={() => setModalImage(photo.src)}
                    >
                      <img src={photo.src} alt={`Kenangan ${index + 1}`} className="w-full h-full object-cover grayscale" />
                    </div>

                    {/* Label Teks Kecil di Samping (Posisi Absolute) */}
                    {photo.labelText && (
                      <div className="absolute top-1/2 -right-4 md:-right-8 transform -translate-y-1/2 bg-rose-950 text-white text-[10px] md:text-xs font-bold px-3 py-1.5 uppercase rounded-sm shadow-md z-10 whitespace-nowrap">
                        {photo.labelText}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* === FOOTER === */}
              <div className="w-full text-center font-bold text-[10px] md:text-sm opacity-80 pt-6 mt-6 border-t border-rose-950/20 uppercase tracking-widest">
                {anniversarySlideSets[currentSlideIndex].madeByText}
              </div>
            </div>

            {/* Tombol Kanan */}
            <button onClick={nextSlide} className="absolute right-2 sm:right-6 z-50 p-2 sm:p-4 text-rose-200 hover:text-white transition-colors bg-white/10 hover:bg-rose-600/50 rounded-full backdrop-blur-md shadow-lg">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-6 h-6 sm:w-10 sm:h-10"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
            </button>
          </div>
        </section>

        {/* ================= SECTION 3: WILD CARD ================= */}
        <section className="h-screen w-full snap-start snap-always relative isolate flex flex-col items-center justify-center px-4 shrink-0 overflow-hidden bg-rose-950">
          <img className="absolute inset-0 w-full h-full object-cover z-0 opacity-20" alt="Wildcard Background" src={BgWildcard} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-rose-950/60 to-transparent z-10"></div>

          <div className="relative z-20 w-full max-w-2xl flex flex-col items-center text-center">
            <h2 className="text-3xl sm:text-5xl font-romantic font-bold text-pink-200 mb-2 drop-shadow-lg">
              Wild Card Q&A
            </h2>
            <p className="text-pink-100/70 text-sm sm:text-lg mb-8">
              Ambil kartu dan jawab jujur bareng-bareng!
            </p>

            <div className="w-full relative perspective-1000">
              <div className={`w-full bg-white/10 border-2 border-pink-300/40 backdrop-blur-xl rounded-3xl p-8 sm:p-14 shadow-[0_0_40px_rgba(244,114,182,0.2)] flex items-center justify-center min-h-[250px] transition-transform duration-500 ${isFlipping ? 'opacity-0 scale-95 rotate-y-90' : 'animate-flip'}`}>
                <h3 className="text-xl sm:text-3xl font-bold text-white leading-relaxed font-romantic text-shadow">
                  "{currentQuestion}"
                </h3>
              </div>
            </div>

            <button 
              onClick={drawCard}
              disabled={isFlipping}
              className="mt-10 px-8 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full font-bold hover:scale-105 transition-transform shadow-lg shadow-pink-500/30 text-lg flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
              </svg>
              Ambil Kartu Random
            </button>
          </div>

          {/* ================= FOOTER ================= */}
          <footer className="absolute bottom-0 w-full bg-black/40 backdrop-blur-md py-6 px-6 text-center text-xs sm:text-sm text-white/50 border-t border-pink-500/20 z-40">
            <p>Dibuat dengan ❤️ oleh Apup untuk Distuy</p>
            <p className="mt-1">Happy 1/2 Anniversary!</p>
          </footer>
        </section>

      </div>
    </>
  );
};