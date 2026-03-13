"use client";

import { useEffect, useMemo, useRef, useState } from "react";

export default function HomePage() {
  const [opened, setOpened] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const [mounted, setMounted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const circleText = useMemo(() => "✿ ХАЙРТ ЭЭЖДЭЭ ✿ ХАЙРТ ЭЭЖДЭЭ ✿ ", []);

  const circleChars = useMemo(() => Array.from(circleText), [circleText]);

  const handleOpen = async () => {
    setOpened(true);

    try {
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        await audioRef.current.play();
      }
    } catch (error) {
      console.log("Audio autoplay blocked:", error);
    }

    setTimeout(() => {
      setShowLetter(true);
    }, 1100);
  };

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  if (!mounted) return null;

  return (
    <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,#fff7fa_0%,#fde8ef_42%,#fffdfd_100%)] text-[#6a4650]">
      <audio ref={audioRef} src="/song.mp3" loop preload="auto" />

      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Great+Vibes&family=Cormorant+Garamond:wght@400;500;600;700&display=swap");

        .font-script {
          font-family: "Great Vibes", cursive;
        }

        .font-serif {
          font-family: "Cormorant Garamond", serif;
        }

        @keyframes floatSoft {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes petalFallA {
          0% {
            transform: translateY(-20px) translateX(0) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.95;
          }
          100% {
            transform: translateY(120vh) translateX(32px) rotate(260deg);
            opacity: 0;
          }
        }

        @keyframes petalFallB {
          0% {
            transform: translateY(-30px) translateX(0) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.95;
          }
          100% {
            transform: translateY(120vh) translateX(-38px) rotate(320deg);
            opacity: 0;
          }
        }

        @keyframes birdFly1 {
          0% {
            transform: translate(-120px, 0px) scale(0.8);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          50% {
            transform: translate(36vw, -45px) scale(1.03);
            opacity: 1;
          }
          100% {
            transform: translate(95vw, -120px) scale(0.82);
            opacity: 0;
          }
        }

        @keyframes birdFly2 {
          0% {
            transform: translate(-110px, 20px) scale(0.7);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          55% {
            transform: translate(44vw, -25px) scale(0.95);
            opacity: 1;
          }
          100% {
            transform: translate(96vw, -90px) scale(0.72);
            opacity: 0;
          }
        }

        @keyframes flapOpen {
          0% {
            transform: translateX(-50%) rotateX(0deg);
          }
          100% {
            transform: translateX(-50%) rotateX(180deg);
          }
        }

        @keyframes letterRise {
          0% {
            transform: translateY(65px) scale(0.94);
            opacity: 0;
          }
          100% {
            transform: translateY(0px) scale(1);
            opacity: 1;
          }
        }

        @keyframes fadeInSoft {
          0% {
            opacity: 0;
            transform: scale(0.98);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes glowPulse {
          0%,
          100% {
            box-shadow: 0 0 0 rgba(255, 182, 193, 0.1);
          }
          50% {
            box-shadow: 0 0 30px rgba(255, 182, 193, 0.28);
          }
        }

        @keyframes flowerFloat1 {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-8px) rotate(3deg);
          }
        }

        @keyframes flowerFloat2 {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-10px) rotate(-4deg);
          }
        }

        .float-soft {
          animation: floatSoft 4s ease-in-out infinite;
        }

        .petal-a {
          animation: petalFallA 11s linear infinite;
        }

        .petal-b {
          animation: petalFallB 13s linear infinite;
        }

        .bird-fly-1 {
          animation: birdFly1 4s ease-in-out forwards;
        }

        .bird-fly-2 {
          animation: birdFly2 4.4s ease-in-out forwards;
        }

        .flap-open {
          animation: flapOpen 0.9s ease-in-out forwards;
          transform-origin: top center;
          backface-visibility: hidden;
        }

        .letter-rise {
          animation: letterRise 1s ease-out forwards;
        }

        .fade-in-soft {
          animation: fadeInSoft 0.8s ease-out forwards;
        }

        .glow-pulse {
          animation: glowPulse 3.2s ease-in-out infinite;
        }

        .flower-float-1 {
          animation: flowerFloat1 3.4s ease-in-out infinite;
        }

        .flower-float-2 {
          animation: flowerFloat2 4s ease-in-out infinite;
        }
      `}</style>

      {/* Falling petals */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="petal-a absolute left-[6%] top-[-20px] text-2xl opacity-80">
          🌸
        </span>
        <span className="petal-b absolute left-[16%] top-[-50px] text-xl opacity-75">
          🌷
        </span>
        <span className="petal-a absolute left-[27%] top-[-65px] text-2xl opacity-75 [animation-delay:1s]">
          🌺
        </span>
        <span className="petal-b absolute left-[40%] top-[-30px] text-xl opacity-80 [animation-delay:1.7s]">
          🌸
        </span>
        <span className="petal-a absolute left-[55%] top-[-75px] text-2xl opacity-70 [animation-delay:2.1s]">
          🌼
        </span>
        <span className="petal-b absolute left-[72%] top-[-40px] text-xl opacity-75 [animation-delay:0.8s]">
          🌹
        </span>
        <span className="petal-a absolute left-[87%] top-[-60px] text-2xl opacity-75 [animation-delay:2.5s]">
          🌸
        </span>
      </div>

      {/* Birds */}
      {opened && (
        <>
          <div className="bird-fly-1 pointer-events-none absolute left-0 top-[20%] z-20 text-3xl">
            🕊️
          </div>
          <div className="bird-fly-2 pointer-events-none absolute left-[-50px] top-[27%] z-20 text-2xl [animation-delay:0.2s]">
            🕊️
          </div>
          <div className="bird-fly-1 pointer-events-none absolute left-[-30px] top-[32%] z-20 text-2xl [animation-delay:0.45s]">
            🕊️
          </div>
          <div className="bird-fly-2 pointer-events-none absolute left-[-60px] top-[24%] z-20 text-xl [animation-delay:0.6s]">
            🕊️
          </div>
        </>
      )}

      <section className="relative z-10 mx-auto flex min-h-screen w-full max-w-md flex-col items-center px-4 pb-10 pt-6 text-center">
        {!opened && (
          <>
            {/* Top heading */}
            <div className="mt-1 flex w-full flex-col items-center">
              <div className="relative mb-3 h-[275px] w-[275px] float-soft">
                <div className="glow-pulse absolute inset-0 rounded-full border border-white/70 bg-white/55 backdrop-blur-sm" />

                {circleChars.map((char, i) => {
                  const angle = (360 / circleChars.length) * i;
                  return (
                    <span
                      key={i}
                      className="font-serif absolute left-1/2 top-1/2 text-[11px] font-semibold tracking-[0.13em] text-rose-500"
                      style={{
                        transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-120px)`,
                        transformOrigin: "center",
                      }}
                    >
                      {char}
                    </span>
                  );
                })}

                <div className="absolute left-1/2 top-1/2 flex h-[182px] w-[182px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[linear-gradient(180deg,#fffbfd_0%,#ffe8ef_100%)] shadow-inner">
                  <div className="flower-float-1 absolute -top-7 text-3xl">
                    🌸
                  </div>
                  <div className="flower-float-2 absolute bottom-2 left-2 text-2xl">
                    🌷
                  </div>
                  <div className="flower-float-1 absolute bottom-2 right-2 text-2xl">
                    🌺
                  </div>
                  <div className="flower-float-2 absolute left-1 top-11 text-2xl">
                    🌹
                  </div>
                  <div className="flower-float-1 absolute right-1 top-11 text-2xl">
                    🌼
                  </div>

                  <div className="px-5">
                    <h1 className="font-serif  text-[24px] leading-tight text-rose-600">
                      Ээж ээ, хүү нь танд
                      <br />
                      хайртай шүү.
                    </h1>
                  </div>
                </div>
              </div>

              <p className="font-serif max-w-[320px] text-[20px] leading-7 text-[#7d5862]">
                Хайрт ээждээ зориулсан итгэлийн захиа
              </p>
            </div>

            {/* Better envelope */}
            {/* Correct envelope */}
            <button
              onClick={handleOpen}
              className="mt-10 border-0 bg-transparent p-0"
            >
              <div className="relative h-[220px] w-[320px] cursor-pointer transition duration-300 hover:scale-[1.02] active:scale-[0.98]">
                {/* top label */}
                <div className="absolute left-1/2 top-0 z-30 w-[170px] -translate-x-1/2 rounded-[40px] bg-white/90 px-6 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.08)]">
                  <span className="font-script text-[34px] text-rose-500">
                    Нээх
                  </span>
                </div>

                {/* small icon */}
                <div className="absolute left-1/2 top-[78px] z-30 -translate-x-1/2 text-5xl">
                  💌
                </div>

                {/* envelope body */}
                <div className="absolute bottom-0 left-1/2 z-10 h-[150px] w-[300px] -translate-x-1/2 rounded-[18px] bg-[linear-gradient(180deg,#f8cad7_0%,#efb2c4_100%)] shadow-[0_20px_45px_rgba(190,120,145,0.22)]" />

                {/* left front fold */}
                <div className="absolute bottom-0 left-[10px] z-20 h-0 w-0 border-b-[78px] border-l-[140px] border-t-[78px] border-b-transparent border-l-[#ffdfe8] border-t-transparent" />

                {/* right front fold */}
                <div className="absolute bottom-0 right-[10px] z-20 h-0 w-0 border-b-[78px] border-r-[140px] border-t-[78px] border-b-transparent border-r-[#ffd7e3] border-t-transparent" />

                {/* bottom flap */}
                <div className="absolute bottom-0 left-1/2 z-25 h-0 w-0 -translate-x-1/2 border-l-[150px] border-r-[150px] border-b-[95px] border-l-transparent border-r-transparent border-b-[#fff1f6]" />

                {/* decorative flowers */}
                <div className="absolute left-[18px] top-[54px] z-30 text-3xl">
                  🌸
                </div>
                <div className="absolute right-[18px] top-[54px] z-30 text-3xl">
                  🌷
                </div>
                <div className="absolute left-[26px] bottom-[22px] z-30 text-2xl">
                  🌺
                </div>
                <div className="absolute right-[26px] bottom-[22px] z-30 text-2xl">
                  🌼
                </div>
              </div>
            </button>
          </>
        )}

        {opened && (
          <div className="mt-6 w-full fade-in-soft">
            <div className="relative mx-auto w-full max-w-[350px]">
              {!showLetter ? (
                <div className="relative h-[250px] w-full">
                  {/* back body */}
                  <div className="absolute bottom-0 left-1/2 z-10 h-[150px] w-[300px] -translate-x-1/2 rounded-[18px] bg-[linear-gradient(180deg,#f8cad7_0%,#efb2c4_100%)] shadow-[0_20px_45px_rgba(190,120,145,0.22)]" />

                  {/* opened top flap */}
                  <div className="flap-open absolute bottom-[74px] left-1/2 z-30 h-0 w-0 -translate-x-1/2 border-l-[150px] border-r-[150px] border-t-[100px] border-l-transparent border-r-transparent border-t-[#ffc9da]" />

                  {/* side folds */}
                  <div className="absolute bottom-0 left-[25px] z-20 h-0 w-0 border-b-[78px] border-l-[125px] border-t-[78px] border-b-transparent border-l-[#ffdfe8] border-t-transparent" />
                  <div className="absolute bottom-0 right-[25px] z-20 h-0 w-0 border-b-[78px] border-r-[125px] border-t-[78px] border-b-transparent border-r-[#ffd7e3] border-t-transparent" />

                  {/* front bottom flap */}
                  <div className="absolute bottom-0 left-1/2 z-25 h-0 w-0 -translate-x-1/2 border-l-[150px] border-r-[150px] border-b-[95px] border-l-transparent border-r-transparent border-b-[#fff1f6]" />
                </div>
              ) : (
                <div className="letter-rise relative rounded-[32px] border border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.98)_0%,rgba(255,245,248,1)_100%)] px-7 pb-9 pt-8 shadow-[0_24px_60px_rgba(191,116,140,0.22)]">
                  <div className="absolute left-4 top-4 text-xl opacity-80">
                    🌸
                  </div>
                  <div className="absolute right-4 top-4 text-xl opacity-80">
                    🌷
                  </div>
                  <div className="absolute bottom-4 left-5 text-lg opacity-70">
                    🌺
                  </div>
                  <div className="absolute bottom-4 right-5 text-lg opacity-70">
                    🌼
                  </div>

                  <div className="mb-5 flex items-center justify-center gap-2 text-2xl">
                    <span>💗</span>
                    <span>🌸</span>
                    <span>💗</span>
                  </div>

                  <h2 className="font-script mb-5 text-center text-[40px] leading-none text-rose-600">
                    Хайрт ээждээ
                  </h2>

                  <div className="font-serif space-y-4 text-left text-[20px] leading-8 text-[#6a4a52]">
                    <p>
                      Энэ захиа бол бусад хүмүүс ээждээ Мартын 8-ны мэнд хүргэж
                      байгаа болохоор Цэлмэг гэдэг хүн дагаж, эсвэл дуурайж мэнд
                      хүргэж байгаа гэсэн үг биш юм. Зүгээр л хүүхдүүдээ
                      хайрлаж, халамжилж, ямар ч үед бидэнд итгэж, түшиг болж
                      ирсэн таны тэр их итгэлийг дурсан санаж бичсэн сэтгэлийн
                      захиа юм.
                    </p>

                    <p>
                      хүүхдүүдээ үргэлж хайрлаж, халамжилж, надад итгэж явдагт
                      тань баярлалаа.
                    </p>

                    <p>
                      Итгэл гэснээс, та надад ямар их итгэдгийг би 9–10 настай
                      байхдаа нэг жижигхэн явдлаас ойлгож билээ.
                    </p>

                    <p>
                      Нэг орой та: “Ээж нь жаахан гадагшаа гараад ирье. Миний
                      хүү гэрээ цэвэрлээд байж байгаарай. Ээж нь ирэхдээ чамд
                      үлгэрийн ном авчирна шүү” гэж хэлээд гарч явсан. Та орой
                      гэртээ ирэх хүртэл би гэрээ цэвэрлэсэн эсэхийг та мэдэх
                      ямар ч боломжгүй байсан. Харин би ч бас таныг үнэхээр ном
                      авчирч өгөх эсэхийг мэдэх ямар ч боломжгүй байлаа. Гэхдээ
                      тэр орой та гэртээ орж ирэхдээ, үнэхээр үлгэрийн ном
                      авчирч ирсэн байсан. Тэр мөчид би нэг зүйлийг ойлгосон. Та
                      намайг гэрээ цэвэрлэсэн эсэхийг мэдэхгүй байсан ч надад
                      итгэсэн. Тэр итгэлээрээ надад амласнаа биелүүлж, ном
                      авчирч өгсөн. Тэр үед би ээж минь надад ямар их итгэдгийг
                      анх удаа үнэхээр ойлгож билээ.
                    </p>

                    <p>
                      Тийм болохоор ээжээ, одоо ч гэсэн над шиг хүүхдэдээ
                      итгэсээр байгаарай. Нэг өдөр танд олон сайхан даашинз авч
                      өгнө.
                    </p>

                    <p className="pt-3 text-right font-semibold text-rose-500">
                      Хайртай хүү тань
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
