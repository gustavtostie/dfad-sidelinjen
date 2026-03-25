export default function SidelinjPage() {
  return (
    <div className="min-h-screen bg-[#0e0c09] text-[#e8dcc8]" style={{ fontFamily: "'Georgia', serif" }}>
      {/* NAV */}
      <nav className="fixed top-0 w-full z-50 bg-[#0e0c09]/95 backdrop-blur border-b border-[#2a2418]">
        <div className="max-w-5xl mx-auto px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🍸</span>
            <div>
              <div className="font-bold text-lg tracking-wide text-[#e8dcc8]">SIDELINJEN</div>
              <div className="text-xs text-[#8a7a5a] tracking-widest uppercase">Bar & Lounge</div>
            </div>
          </div>
          <div className="flex gap-8 text-sm text-[#8a7a5a]">
            <a href="#om" className="hover:text-[#e8dcc8] transition-colors">Om oss</a>
            <a href="#meny" className="hover:text-[#e8dcc8] transition-colors">Meny</a>
            <a href="#ansatte" className="hover:text-[#e8dcc8] transition-colors">Ansatte</a>
            <a href="#kontakt" className="hover:text-[#e8dcc8] transition-colors">Kontakt</a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="pt-32 pb-24 px-8 text-center" style={{ background: "linear-gradient(to bottom, #1a1408, #0e0c09)" }}>
        <p className="text-sm text-[#8a7a5a] tracking-[0.3em] uppercase mb-4">Thorvald Meyers gate 26, Grünerløkka</p>
        <h1 className="text-6xl font-bold text-[#e8dcc8] tracking-tight mb-4">Sidelinjen</h1>
        <p className="text-xl text-[#a09070] mb-8">Din nabolagsbar i hjertet av Grünerløkka</p>
        <div className="flex gap-2 justify-center text-sm text-[#8a7a5a]">
          <span>Man–Tor: 16:00–00:00</span>
          <span className="opacity-30">|</span>
          <span>Fre–Lør: 15:00–02:30</span>
          <span className="opacity-30">|</span>
          <span>Søn: 15:00–22:00</span>
        </div>
      </section>

      {/* OM OSS */}
      <section id="om" className="max-w-3xl mx-auto px-8 py-16">
        <h2 className="text-2xl font-bold text-[#e8dcc8] mb-6 text-center tracking-wide">Om oss</h2>
        <div className="grid grid-cols-2 gap-12 text-[#a09070] leading-relaxed text-sm">
          <p>
            Sidelinjen åpnet i 2016 og har siden vært Grünerløkkas foretrukne stoppested for en god drink og avslappet stemning. Vi har to barer — hoveddisken i 1. etasje og loungen oppe — og et kjøkken som serverer enkle retter til sene kvelder.
          </p>
          <p>
            Vi er stolte av å lage klassiske cocktails med lokale ingredienser, og har et utvalg av norske og importerte ølsorter. Enten du vil sitte stille med en bok eller dele baren med venner, er det plass til deg her.
          </p>
        </div>
      </section>

      {/* ANSATTE */}
      <section id="ansatte" className="bg-[#0a0908] py-16 px-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-[#e8dcc8] mb-10 text-center tracking-wide">Teamet</h2>
          <div className="grid grid-cols-3 gap-6">
            {[
              { name: "Camilla Strand", role: "Barsjef & daglig leder", since: "Siden 2016" },
              { name: "Eskil Dahl", role: "Bartender", since: "Siden 2022" },
              { name: "Jonas Mehren", role: "Bartender — Lounge", since: "Siden 2023" },
              { name: "Silje Hegge", role: "Servitør", since: "Siden 2024" },
              { name: "Tom Brekke", role: "Kjøkken", since: "Siden 2021" },
            ].map(p => (
              <div key={p.name} className="text-center">
                <div className="w-16 h-16 bg-[#1a1812] rounded-full mx-auto mb-3 flex items-center justify-center text-2xl border border-[#2a2418]">
                  👤
                </div>
                <div className="font-semibold text-[#e8dcc8] text-sm">{p.name}</div>
                <div className="text-xs text-[#8a7a5a] mt-1">{p.role}</div>
                <div className="text-xs text-[#5a4a2a] mt-0.5">{p.since}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KONTAKT */}
      <section id="kontakt" className="max-w-3xl mx-auto px-8 py-16 text-center">
        <h2 className="text-2xl font-bold text-[#e8dcc8] mb-6 tracking-wide">Kontakt</h2>
        <div className="text-[#8a7a5a] space-y-2 text-sm font-mono">
          <p>Thorvald Meyers gate 26, 0555 Oslo</p>
          <p>post@sidelinjen.no &nbsp;|&nbsp; +47 22 37 44 10</p>
          <p className="text-[#5a4a2a] text-xs mt-4">Ingen reservasjoner for bardisk — drop-in. Bordbooking for loungen: ring eller send e-post.</p>
        </div>
      </section>

      <footer className="border-t border-[#1a1812] py-6 text-center text-xs text-[#3a3020] font-mono">
        © 2026 Sidelinjen Bar & Lounge AS &nbsp;·&nbsp; Thorvald Meyers gate 26, Oslo
      </footer>
    </div>
  );
}
