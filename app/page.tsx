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

      {/* HERO with bar image */}
      <section className="relative pt-24 pb-0 overflow-hidden">
        <div className="relative h-[520px]">
          {/* Bar image */}
          <img
            src="/sidelinjen-bar.jpg"
            alt="Sidelinjen Bar"
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Dark gradient overlay */}
          <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(14,12,9,0.45) 0%, rgba(14,12,9,0.6) 60%, rgba(14,12,9,1) 100%)" }} />
          {/* Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-8">
            <p className="text-sm text-[#c8a06a] tracking-[0.3em] uppercase mb-4 drop-shadow">Thorvald Meyers gate 26, Grünerløkka</p>
            <h1 className="text-6xl font-bold text-[#f0e6d0] tracking-tight mb-4 drop-shadow-lg">Sidelinjen</h1>
            <p className="text-xl text-[#b0a080] mb-8 drop-shadow">Din nabolagsbar i hjertet av Grünerløkka</p>
            <div className="flex gap-2 justify-center text-sm text-[#9a8a6a] bg-[#0e0c09]/60 px-6 py-2 rounded-full backdrop-blur">
              <span>Man–Tor: 16:00–00:00</span>
              <span className="opacity-30">|</span>
              <span>Fre–Lør: 15:00–02:30</span>
              <span className="opacity-30">|</span>
              <span>Søn: 15:00–22:00</span>
            </div>
          </div>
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

      {/* MENY */}
      <section id="meny" className="bg-[#0a0908] py-16 px-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-[#e8dcc8] mb-10 text-center tracking-wide">Meny</h2>
          <div className="grid grid-cols-2 gap-10">
            {/* Cocktails */}
            <div>
              <h3 className="text-xs tracking-[0.3em] uppercase text-[#8a7a5a] mb-5 border-b border-[#2a2418] pb-2">Signature Cocktails</h3>
              <div className="space-y-5">
                {[
                  { name: "Kveldsdrink", price: "169", desc: "Vodka, ingefær, lime, agurk. Lett og frisk." },
                  { name: "Siste Match", price: "179", desc: "Gin, hylleblomst, sitron, eggehvite." },
                  { name: "Grünerløkka Sour", price: "169", desc: "Aquavit, multebær, sitron, sukker." },
                  { name: "Dark Bar", price: "159", desc: "Mørk rom, kaffe, appelsin, is." },
                  { name: "Nattevakt", price: "175", desc: "Bourbon, honning, timian, sitron." },
                ].map(c => (
                  <div key={c.name} className="flex justify-between items-start gap-4">
                    <div>
                      <div className="font-semibold text-[#e8dcc8] text-sm">{c.name}</div>
                      <div className="text-xs text-[#6a5a3a] mt-0.5">{c.desc}</div>
                    </div>
                    <span className="text-sm text-[#a09070] shrink-0">{c.price},-</span>
                  </div>
                ))}
              </div>
            </div>
            {/* Øl & vin */}
            <div>
              <h3 className="text-xs tracking-[0.3em] uppercase text-[#8a7a5a] mb-5 border-b border-[#2a2418] pb-2">Øl & Vin</h3>
              <div className="space-y-4">
                {[
                  { name: "Ringnes Pilsner (0,4 l)", price: "92" },
                  { name: "Nøgne Ø IPA (0,33 l)", price: "109" },
                  { name: "Aegir Sour (0,33 l)", price: "115" },
                  { name: "Husets rødvin (glass)", price: "119" },
                  { name: "Husets hvitvin (glass)", price: "115" },
                  { name: "Prosecco (glass)", price: "129" },
                ].map(c => (
                  <div key={c.name} className="flex justify-between items-baseline gap-4">
                    <span className="text-sm text-[#c8b88a]">{c.name}</span>
                    <span className="text-sm text-[#a09070] shrink-0">{c.price},-</span>
                  </div>
                ))}
              </div>
              <h3 className="text-xs tracking-[0.3em] uppercase text-[#8a7a5a] mt-8 mb-5 border-b border-[#2a2418] pb-2">Kjøkken</h3>
              <div className="space-y-4">
                {[
                  { name: "Nachos m/salsa & rømme", price: "129" },
                  { name: "Charcuterie-brett (2 pers.)", price: "245" },
                  { name: "Ostebrett (2 pers.)", price: "225" },
                ].map(c => (
                  <div key={c.name} className="flex justify-between items-baseline gap-4">
                    <span className="text-sm text-[#c8b88a]">{c.name}</span>
                    <span className="text-sm text-[#a09070] shrink-0">{c.price},-</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ANSATTE */}
      <section id="ansatte" className="py-16 px-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-[#e8dcc8] mb-10 text-center tracking-wide">Teamet</h2>
          <div className="grid grid-cols-3 gap-8">
            {/* Camilla */}
            <div className="text-center">
              <div className="w-20 h-20 bg-[#1a1812] rounded-full mx-auto mb-3 flex items-center justify-center text-2xl border border-[#2a2418] overflow-hidden">
                <span className="text-3xl">👤</span>
              </div>
              <div className="font-semibold text-[#e8dcc8] text-sm">Camilla Strand</div>
              <div className="text-xs text-[#8a7a5a] mt-1">Barsjef & daglig leder</div>
              <div className="text-xs text-[#5a4a2a] mt-0.5">Siden 2016</div>
            </div>
            {/* Eskil — bruker ekte foto */}
            <div className="text-center">
              <div className="w-20 h-20 rounded-full mx-auto mb-3 border-2 border-[#4a3a28] overflow-hidden">
                <img src="/eskil-dahl.jpg" alt="Eskil Dahl" className="w-full h-full object-cover object-top" />
              </div>
              <div className="font-semibold text-[#e8dcc8] text-sm">Eskil Dahl</div>
              <div className="text-xs text-[#8a7a5a] mt-1">Bartender</div>
              <div className="text-xs text-[#5a4a2a] mt-0.5">Siden 2022</div>
            </div>
            {/* Jonas */}
            <div className="text-center">
              <div className="w-20 h-20 bg-[#1a1812] rounded-full mx-auto mb-3 flex items-center justify-center text-2xl border border-[#2a2418] overflow-hidden">
                <span className="text-3xl">👤</span>
              </div>
              <div className="font-semibold text-[#e8dcc8] text-sm">Jonas Mehren</div>
              <div className="text-xs text-[#8a7a5a] mt-1">Bartender — Lounge</div>
              <div className="text-xs text-[#5a4a2a] mt-0.5">Siden 2023</div>
            </div>
            {/* Silje */}
            <div className="text-center">
              <div className="w-20 h-20 bg-[#1a1812] rounded-full mx-auto mb-3 flex items-center justify-center text-2xl border border-[#2a2418] overflow-hidden">
                <span className="text-3xl">👤</span>
              </div>
              <div className="font-semibold text-[#e8dcc8] text-sm">Silje Hegge</div>
              <div className="text-xs text-[#8a7a5a] mt-1">Servitør</div>
              <div className="text-xs text-[#5a4a2a] mt-0.5">Siden 2024</div>
            </div>
            {/* Tom */}
            <div className="text-center">
              <div className="w-20 h-20 bg-[#1a1812] rounded-full mx-auto mb-3 flex items-center justify-center text-2xl border border-[#2a2418] overflow-hidden">
                <span className="text-3xl">👤</span>
              </div>
              <div className="font-semibold text-[#e8dcc8] text-sm">Tom Brekke</div>
              <div className="text-xs text-[#8a7a5a] mt-1">Kjøkken</div>
              <div className="text-xs text-[#5a4a2a] mt-0.5">Siden 2021</div>
            </div>
          </div>
        </div>
      </section>

      {/* KONTAKT */}
      <section id="kontakt" className="bg-[#0a0908] max-w-full px-8 py-16 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-[#e8dcc8] mb-6 tracking-wide">Kontakt</h2>
          <div className="text-[#8a7a5a] space-y-2 text-sm font-mono">
            <p>Thorvald Meyers gate 26, 0555 Oslo</p>
            <p>post@sidelinjen.no &nbsp;|&nbsp; +47 22 37 44 10</p>
            <p className="text-[#5a4a2a] text-xs mt-4">Ingen reservasjoner for bardisk — drop-in. Bordbooking for loungen: ring eller send e-post.</p>
          </div>
          {/* Simple map placeholder */}
          <div className="mt-8 bg-[#1a1812] rounded-lg h-40 flex items-center justify-center border border-[#2a2418]">
            <div className="text-center">
              <div className="text-2xl mb-2">📍</div>
              <div className="text-xs text-[#5a4a2a] font-mono">Thorvald Meyers gate 26, Grünerløkka</div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#1a1812] py-6 text-center text-xs text-[#3a3020] font-mono">
        © 2026 Sidelinjen Bar & Lounge AS &nbsp;·&nbsp; Thorvald Meyers gate 26, Oslo
      </footer>
    </div>
  );
}
