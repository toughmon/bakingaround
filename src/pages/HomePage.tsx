function HomePage() {
  return (
    <>
      {/* ─── Featured Hero Section ─── */}
      <section className="relative">
        <div className="w-full relative rounded-xl overflow-hidden aspect-[4/3] shadow-xl">
          <img
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuATBA5jML8aVvsDCzsINCP8_tOc4gCUqzG1bbOp7g5HURiQ6Wy3m1bdo02YHZhsuk6Ay-QR5nM3o0tNDQa81RuCiOcrNNoRc-a74Sec6DlLECNvNsCFdrVtJ3kE88dKtSi9nbm3zUzckVEg_-7Cchab0FCTTVJHX_xDNN7yWz3Bjq73M8c2iYmj_aIcxNhWRwK-j9kHWhXfZ6BUc5_5S7XOFh3e-TynkysziOnDRseKIsLa-Oaz3hkTDhH3cMNWWzxDy7jJLr4sLMry"
            alt="클래식 사워도우 빵"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-6">
            <span className="text-white/80 text-xs uppercase tracking-widest mb-1">오늘의 추천 빵</span>
            <h2 className="font-headline text-2xl text-white font-bold leading-tight mb-3">
              클래식 천연 사워도우
            </h2>
            <button className="bg-primary text-on-primary px-5 py-2 rounded-lg text-sm font-semibold active:opacity-90 transition-all flex items-center gap-2 w-fit">
              레시피 보기 <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>
        </div>

        {/* Next in Rotation */}
        <div className="mt-4 bg-surface-container-low p-4 rounded-xl space-y-3 border border-outline-variant/10">
          <h3 className="font-headline text-base font-bold text-primary">다음 레시피</h3>
          <div className="flex gap-3 items-center">
            <img
              className="w-14 h-14 rounded-lg object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmhxTCUwVZI3sXtuUkgF5VMpUcO5DVnU38MhWJNpp-kXmZaO7jbxcEA79GXQQMOITCma_Q7aDGZH1bXzh2cD9ucyG3B5odCgriITNFjtGVh_XtAPoHkTP1NDwnEWiWYghKBNNiKl0GtPgmvG_pY_FIjoXXsM2-_DunXKa--QoQS6FlEhlpfdT3s7771dl_TIb4ro4x4A53NhAURAquinTwz8Ue4FV47uXb4vX0n6LaO-5C8NUAd7epgh5f645xIanaWDkgfQD9AZHe"
              alt="허니 크루아상"
            />
            <div>
              <p className="font-bold text-on-surface text-sm">허니 글레이즈 크루아상</p>
              <p className="text-xs text-on-surface-variant">45분 • 고급</p>
            </div>
          </div>
          <div className="flex gap-3 items-center opacity-50">
            <img
              className="w-14 h-14 rounded-lg object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuACl7LMQzGzKgTJglXYHYgkjOG2VgqeWlwHy5Nm7-HqO0Uc7Jk5vmMp4fwYTelHS_u4dSUZqx51tPLkD6tUs2KaIjP96p6ucMIJjLYyaphe3ivCq2z481lCo36P-E_L6csPVUaILif4fvK0-PnBBFiWvNEJD6CDCTXsf3KMJbIEWyVoxrdO2aVLrl23-pRAoes38ZblPQsxC3ra3Ge2zMkmLKim7kzrT0M08N80d6K59Y--f2nDeXhzwFlPdMjgi-3Qgfx67uSYq9Uz"
              alt="통밀 빵"
            />
            <div>
              <p className="font-bold text-on-surface text-sm">러스틱 통밀 빵</p>
              <p className="text-xs text-on-surface-variant">3시간 • 중급</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Trending Recipes ─── */}
      <section className="space-y-4">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="font-headline text-2xl font-bold tracking-tight">인기 레시피</h2>
            <p className="text-on-surface-variant text-xs mt-0.5">지금 커뮤니티에서 인기 있는 레시피</p>
          </div>
          <button className="text-primary font-bold text-xs">모두 보기</button>
        </div>

        {/* Horizontal Scroll Cards */}
        <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4 snap-x snap-mandatory scrollbar-hide">
          {[
            {
              img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD2T9e6tU8JqN7tcw5UJqSfA6tFuPzTUaUfygC4HCwuYJFWVEzf1LMpDciG-ePkssgGSOxavLQmHWUuHAADAGX8RCiqR7xNEIeoxDQ-d1Mg0WuvSIfC8S2rMdY5YfKt_xRLHTRct7Ds1wMR-1GKGj85sOEiHVxukwSIQZw0W4VVUuStBuhS59eHB_jto_MHLT7oFXgOMGV5LPgTofG6EyWTMAIML7kKMFBmyFhSXv3AxiQnLZoVNNjXZdnUhyvO0r8Cb70sQTjdFZH3',
              title: '바다소금 로즈마리 포카치아',
              tags: [{ label: '쉬움', variant: 'secondary' }, { label: '비건', variant: 'tertiary' }],
              time: '1시간 20분',
              level: '초급',
            },
            {
              img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCwuSGnQBFSbAeQn6L9ravcA6HZlPoaKX7hc03hWH41TlNsejs9hPQ3MfJQvJWB-EJ3_fcRVmb6sp8oycIo7M-5KAHU8Bftg0PhZ0h4BR8oA40P7rLphDrHHdpAEfC74rW6wsgTuSmFfTsKrYtFKMLW_kU1vXoFUbO5azCAj35efZxOj1LbyyRfVIInWAH-cPuGIPs0G-9yARBf-8W399Aec8T-d37E5MuziOxRYVMOMT060UzV_AZNl7DQ4JvsMsrDYC4i6cTHuJmQ',
              title: '다크 초콜릿 바브카',
              tags: [{ label: '중급', variant: 'secondary' }],
              time: '4시간',
              level: '고급',
            },
            {
              img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB45cPOPrv9EVvc1-TYnLcQn-Vws4yIHG-plZmJCXvSyaI1qqF4VpNc-d0ZepHyJ_tuTzzIx8t596Fk5d3VmF-Cp2bN0Glz4f7LP7aWLV1cev1Pf0ltYO_oM93eWjWltAo_uhSZDmu2JdYbZ8OygZdl4qi8ZzxvsQqCYHV4w9zvM4HWmaGx-CRtWknsS974rGecIqTdBB5z0Ixe52cQQB-iUm60AG7yJ_PAts0QCS_WD0UpxuJpyQgCVdEl8ppKKXzhoDgJeIVNXMfb',
              title: '브리오슈 시나몬 롤',
              tags: [{ label: '인기', variant: 'secondary' }],
              time: '12시간',
              level: '중급',
            },
          ].map((recipe, i) => (
            <div key={i} className="min-w-[72vw] max-w-[72vw] snap-start bg-surface-container-lowest rounded-xl overflow-hidden flex-shrink-0 active:scale-[0.98] transition-transform">
              <div className="relative aspect-square overflow-hidden">
                <img className="w-full h-full object-cover" src={recipe.img} alt={recipe.title} />
                <div className="absolute top-3 right-3 bg-surface/90 backdrop-blur-md p-2 rounded-full shadow-sm">
                  <span className="material-symbols-outlined text-primary text-xl">favorite</span>
                </div>
              </div>
              <div className="p-4 space-y-2">
                <div className="flex gap-2">
                  {recipe.tags.map((tag, j) => (
                    <span
                      key={j}
                      className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                        tag.variant === 'secondary'
                          ? 'bg-secondary-container text-on-secondary-container'
                          : 'bg-tertiary-fixed text-on-tertiary-fixed-variant'
                      }`}
                    >
                      {tag.label}
                    </span>
                  ))}
                </div>
                <h3 className="font-headline text-base font-bold">{recipe.title}</h3>
                <div className="flex items-center gap-3 text-xs text-on-surface-variant">
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">schedule</span> {recipe.time}
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">bar_chart</span> {recipe.level}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Community Bento Grid ─── */}
      <section className="space-y-4">
        <div>
          <h2 className="font-headline text-2xl font-bold tracking-tight">커뮤니티</h2>
          <p className="text-on-surface-variant text-xs mt-0.5">다른 베이커들의 오븐에서 나온 작품</p>
        </div>

        <div className="grid grid-cols-2 grid-rows-[1fr_1fr_auto] gap-3 h-[420px]">
          {/* Large featured */}
          <div className="col-span-1 row-span-2 relative rounded-xl overflow-hidden shadow-sm">
            <img
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDqjzreVnzqxNHohXrvPqi3OUz7lFbGXrVxrAdehA7sT4a5QcJqGcL1rE4r2Oje4qA_SoRKnExC9qhhgLhxmTff9gwYQco1-R2ppYKwyN_G4B1NjDdpv1n4cruwEItJwgmRPuuAGeO2qvOZBrPt5auScjEGeK-bWKbTSPXypofeeMhFwTuBH3S9-XGoeXTXH_U2UAS0txylNGqfjK03CgunbiwqXi72ZSRG5euaEuyTM1L5cmquZakvacuxtC7mr4H1m8FSqf1FMQsP"
              alt="빵 크럼 구조"
            />
            <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full border border-white/20 overflow-hidden">
                  <img
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDUbGaw6C1HDTaXNrylftdgA6yweHzOhF1RiHBYi3EH5S04xQz88T4AFgZDlY9jlNJb8jbb6Mou9YOdxV32P9rEfSJBKJ568pYUBulCUy_nxTx_SoSNXHi597ok4fu1rDa4gGrS8DaeLmCfGxuKT5SPzrKBJbNFaKUbtn-nnTlodAGAlIK4ahZTuafhZgNmwFyLfSM4Qbp_1Lf6rk-aD6P0B1FGgLUWHyb9qw6T6_6OU_r4P9lqO9Y9cD_X81OcWGvmzI57lfSS_OHp"
                    alt="프로필"
                  />
                </div>
                <div>
                  <p className="text-white text-[10px] font-bold">@ElenaBakes</p>
                  <p className="text-white/70 text-[9px]">80% 수화 크럼 성공!</p>
                </div>
              </div>
            </div>
          </div>

          {/* Top right */}
          <div className="relative rounded-xl overflow-hidden shadow-sm">
            <img
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuADwfa1tTF3LongXdtzLsa57ngmGyhcQz8nVDVLVAmWfNAf4NQK01jNSD2UextQ_ah9BZs9DWrEEt7cGL2MRzWzUXML37DtiveoI_yoEcakIviYI8I9j1rkrZdBki4UbmRDs2POq9OB9zMj37OxuWWiUq7rZ2X6ufhQTaHWXKFeE7lBVeK2IxFXlnywb6-cfoUDczsbQgX8kJOTF8JncotdobTkOUJYh7zFo3xuKcRhyybdiqm3rsf65lMC0bs-sxEyHAYPtEoGjS0D"
              alt="베이킹 재료"
            />
            <div className="absolute inset-0 bg-black/20" />
          </div>

          {/* Bottom right */}
          <div className="relative rounded-xl overflow-hidden shadow-sm">
            <img
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAPWJI7DfwTINuwkMB5tuII3f6Ra8GB5A44pCZQGFVRgY-peVinZSbQFBuwxfXUD8D2ZLMfTlVm_rp7r-EWE_1szHdAX0ouNX9Cuxe7CVrja0UIh9Eztaj8u80p-bD0Bj19aqWCbCsghu6z0axc-WBtKM51w9cZilncSeAJOhPELQpZDaZzQ7aAvWd33-5zRMCNPPhh68lEDC5DIFLxtSmjw0WJkoFuSLXDbJ2DyGszjD44xPHB4zFC4tC1W8tE50NMtf-NCqQNvts9"
              alt="반죽 작업"
            />
            <div className="absolute inset-0 bg-black/20" />
          </div>

          {/* Full width bottom */}
          <div className="col-span-2 relative rounded-xl overflow-hidden shadow-sm h-28">
            <img
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdn3taS152uIJt_elomybizyEqUVwUdvG5kS_EQCzx-Ac0pOnUZsJA8msyoLhsQEkkSKnUPWAw3mr8_SRA6HHw1b0cktW1EeQJ3Emdjf_AkOwk_4elKkUVWuerMEhPN04wnfyXgl7PPvXJMqXZoLDsdkecdmo5cEEJop-b4E53NShKItWQPwY1Tvrx9CYiQAj8Qzs224PXDeGfcESfi8N824Tmtokho2Zq7y0-X5XOGyax9MZaiNz8gr_exSS1C1wgPlndSGKmG-2i"
              alt="다양한 빵"
            />
            <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
              <span className="text-white font-headline text-base font-bold">+24 오늘 더보기</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Baker's Tip ─── */}
      <section className="bg-surface-container-low/50 backdrop-blur-lg border border-outline-variant/30 rounded-2xl p-6 text-center space-y-3 mb-4">
        <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>lightbulb</span>
        <h3 className="font-headline text-xl font-bold">베이커 팁: 플로트 테스트</h3>
        <p className="text-on-surface-variant text-sm leading-relaxed">
          반죽을 시작하기 전, 활성 스타터 한 티스푼을 물잔에 떨어뜨려 보세요.
          뜨면 발효가 완료된 것이고, 가라앉으면 몇 시간 더 먹여야 합니다.
        </p>
      </section>
    </>
  );
}

export default HomePage;
