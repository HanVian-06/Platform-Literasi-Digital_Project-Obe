/* ============================================================================
   Modul Ilustrasi SVG Adaptif Tema & Palet Warna — NETRA (ES Module)
   Seluruh ilustrasi (Hero Beranda/Onboarding & 10 Artikel) memakai token CSS
   --ill-* sehingga berubah mulus mengikuti Mode Terang/Gelap dan 5 palet warna.
   ============================================================================ */

export const INLINE_ILLUSTRATIONS = {
  'assets/images/hero-literasi-light.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid meet" fill="none">
  <defs>
    <pattern id="hl-dots" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1" fill="var(--ill-ink)" fill-opacity="0.1"/>
    </pattern>
  </defs>
  <rect width="800" height="500" fill="var(--ill-canvas)"/>
  <rect width="800" height="500" fill="url(#hl-dots)"/>
  <circle cx="430" cy="252" r="196" stroke="var(--ill-ink)" stroke-opacity="0.09" stroke-width="1.25"/>
  <circle cx="430" cy="252" r="144" stroke="var(--ill-ink)" stroke-opacity="0.08" stroke-width="1.25" stroke-dasharray="5 6"/>
  <circle cx="578" cy="148" r="88" fill="var(--ill-accent-soft)"/>
  <circle cx="204" cy="348" r="74" fill="var(--ill-positive-soft)"/>
  <ellipse cx="398" cy="414" rx="258" ry="18" fill="var(--ill-ink)" fill-opacity="0.07"/>
  <rect x="444" y="82" width="182" height="314" rx="24" fill="var(--ill-panel-dark)" stroke="var(--ill-panel-dark-stroke)" stroke-width="1.8"/>
  <rect x="456" y="96" width="158" height="286" rx="16" fill="var(--ill-surface)"/>
  <rect x="514" y="106" width="42" height="4.5" rx="2.25" fill="var(--ill-ink)" fill-opacity="0.2"/>
  <rect x="472" y="128" width="126" height="82" rx="10" fill="var(--ill-surface-alt)"/>
  <circle cx="535" cy="162" r="22" fill="var(--ill-positive)"/>
  <path d="M525 162.5L532 169.5L546 154.5" stroke="var(--ill-on-positive)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="498" y="194" width="74" height="5.5" rx="2.75" fill="var(--ill-ink)" fill-opacity="0.42"/>
  <rect x="472" y="228" width="112" height="9" rx="4.5" fill="var(--ill-ink)"/>
  <rect x="472" y="246" width="126" height="6.5" rx="3.25" fill="var(--ill-ink-muted)" fill-opacity="0.6"/>
  <rect x="472" y="261" width="102" height="6.5" rx="3.25" fill="var(--ill-ink-muted)" fill-opacity="0.6"/>
  <rect x="472" y="286" width="84" height="22" rx="11" fill="var(--ill-accent-soft)"/>
  <rect x="488" y="294.5" width="52" height="5" rx="2.5" fill="var(--ill-accent)"/>
  <path d="M126 178C126 169 133 162 142 162H312C330 162 344 173 348 188C352 173 366 162 384 162H536C545 162 552 169 552 178V386C552 395 545 402 536 402H380C364 402 353 409 348 416C343 409 332 402 316 402H142C133 402 126 395 126 386V178Z" fill="var(--ill-panel-dark)" stroke="var(--ill-panel-dark-stroke)" stroke-width="1.5"/>
  <path d="M142 172H310C328 172 344 185 348 202V396C342 386 328 380 310 380H142V172Z" fill="var(--ill-surface)" stroke="var(--ill-stroke)" stroke-width="2"/>
  <path d="M536 172H386C368 172 352 185 348 202V396C354 386 368 380 386 380H536V172Z" fill="var(--ill-surface-alt)" stroke="var(--ill-stroke)" stroke-width="2"/>
  <line x1="348" y1="200" x2="348" y2="394" stroke="var(--ill-ink)" stroke-opacity="0.24" stroke-width="2"/>
  <path d="M446 172H474V238L460 226L446 238V172Z" fill="var(--ill-accent)"/>
  <rect x="172" y="204" width="66" height="6" rx="3" fill="var(--ill-accent)"/>
  <rect x="172" y="222" width="136" height="12" rx="4" fill="var(--ill-ink)"/>
  <rect x="172" y="242" width="110" height="12" rx="4" fill="var(--ill-ink)"/>
  <rect x="172" y="272" width="142" height="6.5" rx="3.25" fill="var(--ill-ink-muted)" fill-opacity="0.62"/>
  <rect x="172" y="288" width="132" height="6.5" rx="3.25" fill="var(--ill-ink-muted)" fill-opacity="0.62"/>
  <rect x="172" y="304" width="140" height="6.5" rx="3.25" fill="var(--ill-ink-muted)" fill-opacity="0.62"/>
  <rect x="172" y="320" width="98" height="6.5" rx="3.25" fill="var(--ill-ink-muted)" fill-opacity="0.62"/>
  <circle cx="384" cy="272" r="8" fill="var(--ill-positive)"/>
  <path d="M380.5 272L383 274.5L388 269.5" stroke="var(--ill-on-positive)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="402" y="268.5" width="102" height="7" rx="3.5" fill="var(--ill-ink)" fill-opacity="0.76"/>
  <circle cx="384" cy="302" r="8" fill="var(--ill-positive)"/>
  <path d="M380.5 302L383 304.5L388 299.5" stroke="var(--ill-on-positive)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="402" y="298.5" width="88" height="7" rx="3.5" fill="var(--ill-ink)" fill-opacity="0.66"/>
  <circle cx="384" cy="332" r="8" fill="var(--ill-accent)"/>
  <path d="M380.5 332L383 334.5L388 329.5" stroke="var(--ill-on-accent)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="402" y="328.5" width="96" height="7" rx="3.5" fill="var(--ill-ink)" fill-opacity="0.66"/>
  <circle cx="576" cy="322" r="64" fill="var(--ill-surface)" fill-opacity="0.96" stroke="var(--ill-ink)" stroke-width="3.2"/>
  <circle cx="576" cy="322" r="49" fill="var(--ill-positive-soft)" stroke="var(--ill-positive)" stroke-width="2" stroke-dasharray="5 5"/>
  <path d="M556 322.5L569 335.5L598 306.5" stroke="var(--ill-positive)" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
  <line x1="624" y1="368" x2="674" y2="418" stroke="var(--ill-ink)" stroke-width="13" stroke-linecap="round"/>
  <line x1="624" y1="368" x2="674" y2="418" stroke="var(--ill-accent)" stroke-width="4.5" stroke-linecap="round"/>
  <circle cx="176" cy="116" r="44" fill="var(--ill-surface)" stroke="var(--ill-stroke)" stroke-width="2.2"/>
  <path d="M176 92L200 101V119C200 133 189 144 176 149C163 144 152 133 152 119V101L176 92Z" fill="var(--ill-accent-soft)" stroke="var(--ill-accent)" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M167 119L173.5 125.5L186 112.5" stroke="var(--ill-accent)" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M220 116C288 86 376 86 432 118" stroke="var(--ill-ink)" stroke-opacity="0.24" stroke-width="1.5" stroke-dasharray="4 5"/>
  <path d="M674 114L678 124L688 128L678 132L674 142L670 132L660 128L670 124L674 114Z" fill="var(--ill-accent)"/>
  <circle cx="96" cy="244" r="5" fill="var(--ill-ink)" fill-opacity="0.24"/>
</svg>`,

  'assets/images/artikel-pesan-berantai.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid meet" fill="none">
  <defs>
    <pattern id="a1-dots" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1" fill="var(--ill-ink)" fill-opacity="0.09"/>
    </pattern>
  </defs>
  <rect width="800" height="500" fill="var(--ill-canvas)"/>
  <rect width="800" height="500" fill="url(#a1-dots)"/>
  <circle cx="628" cy="148" r="98" fill="var(--ill-accent-soft)"/>
  <circle cx="192" cy="366" r="84" fill="var(--ill-positive-soft)"/>
  <rect x="82" y="76" width="212" height="348" rx="26" fill="var(--ill-panel-dark)" stroke="var(--ill-panel-dark-stroke)" stroke-width="1.8"/>
  <rect x="96" y="94" width="184" height="312" rx="16" fill="var(--ill-surface)"/>
  <rect x="164" y="104" width="48" height="4.5" rx="2.25" fill="var(--ill-ink)" fill-opacity="0.2"/>
  <rect x="112" y="126" width="152" height="96" rx="12" fill="var(--ill-accent-soft)" stroke="var(--ill-accent)" stroke-width="1.8"/>
  <path d="M130 146L140 153L130 160M141 146L151 153L141 160" stroke="var(--ill-accent)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="160" y="149" width="84" height="7" rx="3.5" fill="var(--ill-accent)"/>
  <rect x="128" y="174" width="118" height="7" rx="3.5" fill="var(--ill-ink)" fill-opacity="0.72"/>
  <rect x="128" y="191" width="92" height="7" rx="3.5" fill="var(--ill-ink)" fill-opacity="0.48"/>
  <rect x="112" y="244" width="152" height="136" rx="12" fill="var(--ill-positive-soft)" stroke="var(--ill-positive)" stroke-width="1.8"/>
  <circle cx="188" cy="288" r="22" fill="var(--ill-positive)"/>
  <path d="M178 288.5L185 295.5L199 280.5" stroke="var(--ill-on-positive)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="142" y="324" width="92" height="7" rx="3.5" fill="var(--ill-ink)"/>
  <rect x="156" y="340" width="64" height="6" rx="3" fill="var(--ill-positive)"/>
  <path d="M294 174H382" stroke="var(--ill-accent)" stroke-width="2.5" stroke-dasharray="6 5"/>
  <path d="M356 174C386 174 386 122 426 122" stroke="var(--ill-accent)" stroke-opacity="0.5" stroke-width="2" stroke-dasharray="5 5"/>
  <path d="M356 174C386 174 386 226 426 226" stroke="var(--ill-accent)" stroke-opacity="0.5" stroke-width="2" stroke-dasharray="5 5"/>
  <rect x="424" y="88" width="292" height="324" rx="18" fill="var(--ill-surface)" stroke="var(--ill-stroke)" stroke-width="2.2"/>
  <path d="M454 144L570 110L686 144H454Z" fill="var(--ill-surface-alt)" stroke="var(--ill-stroke)" stroke-width="2" stroke-linejoin="round"/>
  <rect x="454" y="144" width="232" height="14" rx="3" fill="var(--ill-panel-dark)"/>
  <g stroke="var(--ill-stroke)" stroke-width="1.8">
    <rect x="466" y="158" width="40" height="162" rx="6" fill="var(--ill-surface)"/>
    <rect x="522" y="158" width="40" height="162" rx="6" fill="var(--ill-surface)"/>
    <rect x="578" y="158" width="40" height="162" rx="6" fill="var(--ill-surface)"/>
    <rect x="634" y="158" width="40" height="162" rx="6" fill="var(--ill-surface)"/>
  </g>
  <circle cx="486" cy="186" r="8" fill="var(--ill-accent)"/>
  <circle cx="542" cy="186" r="8" fill="var(--ill-positive)"/>
  <circle cx="598" cy="186" r="8" fill="var(--ill-warning)"/>
  <circle cx="654" cy="186" r="8" fill="var(--ill-ink)"/>
  <g stroke="var(--ill-ink)" stroke-opacity="0.22" stroke-width="2" stroke-linecap="round">
    <line x1="486" y1="210" x2="486" y2="300"/>
    <line x1="542" y1="210" x2="542" y2="300"/>
    <line x1="598" y1="210" x2="598" y2="300"/>
    <line x1="654" y1="210" x2="654" y2="300"/>
  </g>
  <rect x="454" y="320" width="232" height="18" rx="4" fill="var(--ill-panel-dark)"/>
  <rect x="454" y="354" width="232" height="34" rx="10" fill="var(--ill-surface-alt)"/>
  <circle cx="478" cy="371" r="9" fill="var(--ill-positive)"/>
  <path d="M474.5 371L477 373.5L482 368.5" stroke="var(--ill-on-positive)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="498" y="367.5" width="164" height="7" rx="3.5" fill="var(--ill-ink)" fill-opacity="0.72"/>
  <circle cx="384" cy="174" r="28" fill="var(--ill-accent)" stroke="var(--ill-surface)" stroke-width="4"/>
  <path d="M374 164L394 184M394 164L374 184" stroke="var(--ill-on-accent)" stroke-width="4" stroke-linecap="round"/>
</svg>`,

  'assets/images/artikel-sumber-tanggal.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid meet" fill="none">
  <defs>
    <pattern id="a2-dots" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1" fill="var(--ill-ink)" fill-opacity="0.09"/>
    </pattern>
  </defs>
  <rect width="800" height="500" fill="var(--ill-canvas)"/>
  <rect width="800" height="500" fill="url(#a2-dots)"/>
  <circle cx="176" cy="134" r="92" fill="var(--ill-positive-soft)"/>
  <rect x="242" y="64" width="406" height="264" rx="16" fill="var(--ill-surface-alt)" stroke="var(--ill-stroke)" stroke-opacity="0.5" stroke-width="2"/>
  <line x1="242" y1="104" x2="648" y2="104" stroke="var(--ill-ink)" stroke-opacity="0.14" stroke-width="1.5"/>
  <rect x="268" y="79" width="88" height="12" rx="6" fill="var(--ill-surface)"/>
  <rect x="370" y="79" width="88" height="12" rx="6" fill="var(--ill-ink)" fill-opacity="0.16"/>
  <rect x="96" y="102" width="424" height="328" rx="16" fill="var(--ill-surface)" stroke="var(--ill-stroke)" stroke-width="2.2"/>
  <line x1="96" y1="150" x2="520" y2="150" stroke="var(--ill-ink)" stroke-opacity="0.14" stroke-width="1.5"/>
  <rect x="122" y="118" width="144" height="20" rx="10" fill="var(--ill-surface-alt)"/>
  <circle cx="136" cy="128" r="4.5" fill="var(--ill-positive)"/>
  <rect x="148" y="125" width="98" height="6" rx="3" fill="var(--ill-ink)"/>
  <rect x="384" y="118" width="110" height="20" rx="10" fill="var(--ill-accent-soft)"/>
  <rect x="400" y="125" width="78" height="6" rx="3" fill="var(--ill-accent)"/>
  <rect x="122" y="172" width="372" height="152" rx="10" fill="var(--ill-surface-alt)" stroke="var(--ill-ink)" stroke-opacity="0.18" stroke-width="1.5"/>
  <path d="M142 304L218 232L286 280L356 218L474 304H142Z" fill="var(--ill-ink)" fill-opacity="0.16"/>
  <circle cx="212" cy="210" r="16" fill="var(--ill-surface)"/>
  <path d="M210 202V188H226M390 188H406V202M210 294V308H226M390 308H406V294" stroke="var(--ill-accent)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="308" cy="248" r="24" stroke="var(--ill-accent)" stroke-width="2" stroke-dasharray="4 4"/>
  <rect x="122" y="344" width="256" height="11" rx="5" fill="var(--ill-ink)"/>
  <rect x="122" y="368" width="358" height="7.5" rx="3.75" fill="var(--ill-ink-muted)" fill-opacity="0.6"/>
  <rect x="122" y="388" width="290" height="7.5" rx="3.75" fill="var(--ill-ink-muted)" fill-opacity="0.6"/>
  <rect x="498" y="138" width="206" height="118" rx="14" fill="var(--ill-panel-dark)" stroke="var(--ill-panel-dark-stroke)" stroke-width="1.6"/>
  <rect x="522" y="162" width="66" height="8" rx="4" fill="var(--ill-accent-bright)"/>
  <rect x="522" y="184" width="154" height="11" rx="5" fill="var(--ill-on-dark)"/>
  <rect x="522" y="208" width="112" height="9" rx="4.5" fill="var(--ill-positive)"/>
  <circle cx="584" cy="332" r="68" fill="var(--ill-surface)" stroke="var(--ill-ink)" stroke-width="3"/>
  <circle cx="584" cy="332" r="52" fill="var(--ill-positive-soft)" stroke="var(--ill-positive)" stroke-width="2.2"/>
  <path d="M562 332.5L576 346.5L608 313.5" stroke="var(--ill-positive)" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
  <line x1="634" y1="382" x2="684" y2="432" stroke="var(--ill-ink)" stroke-width="12" stroke-linecap="round"/>
  <line x1="634" y1="382" x2="684" y2="432" stroke="var(--ill-accent)" stroke-width="4" stroke-linecap="round"/>
</svg>`,

  'assets/images/artikel-saring-sharing.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid meet" fill="none">
  <defs>
    <pattern id="a3-dots" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1" fill="var(--ill-ink)" fill-opacity="0.09"/>
    </pattern>
  </defs>
  <rect width="800" height="500" fill="var(--ill-canvas)"/>
  <rect width="800" height="500" fill="url(#a3-dots)"/>
  <path d="M358 106C282 70 188 94 142 164C94 236 108 334 176 388C234 434 316 436 376 392" stroke="var(--ill-accent)" stroke-width="2.75" stroke-dasharray="8 7" stroke-linecap="round"/>
  <circle cx="272" cy="252" r="126" fill="var(--ill-surface)" stroke="var(--ill-stroke)" stroke-width="2.2"/>
  <circle cx="272" cy="252" r="80" fill="var(--ill-accent-soft)" stroke="var(--ill-accent)" stroke-opacity="0.45" stroke-width="1.75"/>
  <circle cx="272" cy="236" r="18" fill="var(--ill-ink)"/>
  <path d="M242 284C246 265 258 258 272 258C286 258 298 265 302 284" fill="var(--ill-ink)"/>
  <path d="M398 252H506" stroke="var(--ill-ink)" stroke-width="2.75" stroke-linecap="round"/>
  <path d="M400 220L514 140" stroke="var(--ill-positive)" stroke-width="2.75" stroke-linecap="round"/>
  <path d="M400 284L514 364" stroke="var(--ill-warning)" stroke-width="2.75" stroke-linecap="round"/>
  <rect x="514" y="88" width="206" height="86" rx="14" fill="var(--ill-surface)" stroke="var(--ill-positive)" stroke-width="2.2"/>
  <circle cx="548" cy="131" r="16" fill="var(--ill-positive-soft)"/>
  <circle cx="548" cy="131" r="7" fill="var(--ill-positive)"/>
  <rect x="578" y="118" width="116" height="9" rx="4.5" fill="var(--ill-ink)"/>
  <rect x="578" y="137" width="84" height="7" rx="3.5" fill="var(--ill-ink-muted)" fill-opacity="0.65"/>
  <rect x="506" y="209" width="214" height="86" rx="14" fill="var(--ill-surface)" stroke="var(--ill-accent)" stroke-width="2.2"/>
  <circle cx="540" cy="252" r="16" fill="var(--ill-accent-soft)"/>
  <circle cx="540" cy="252" r="7" fill="var(--ill-accent)"/>
  <rect x="570" y="239" width="124" height="9" rx="4.5" fill="var(--ill-ink)"/>
  <rect x="570" y="258" width="94" height="7" rx="3.5" fill="var(--ill-ink-muted)" fill-opacity="0.65"/>
  <rect x="514" y="330" width="206" height="86" rx="14" fill="var(--ill-surface)" stroke="var(--ill-warning)" stroke-width="2.2"/>
  <circle cx="548" cy="373" r="16" fill="var(--ill-warning-soft)"/>
  <circle cx="548" cy="373" r="7" fill="var(--ill-warning)"/>
  <rect x="578" y="360" width="112" height="9" rx="4.5" fill="var(--ill-ink)"/>
  <rect x="578" y="379" width="78" height="7" rx="3.5" fill="var(--ill-ink-muted)" fill-opacity="0.65"/>
</svg>`,

  'assets/images/artikel-phishing-keamanan.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid meet" fill="none">
  <defs>
    <pattern id="a4-dots" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1" fill="var(--ill-ink)" fill-opacity="0.09"/>
    </pattern>
  </defs>
  <rect width="800" height="500" fill="var(--ill-canvas)"/>
  <rect width="800" height="500" fill="url(#a4-dots)"/>
  <circle cx="592" cy="322" r="118" fill="var(--ill-accent-soft)"/>
  <rect x="116" y="66" width="236" height="368" rx="28" fill="var(--ill-panel-dark)" stroke="var(--ill-panel-dark-stroke)" stroke-width="1.8"/>
  <rect x="134" y="92" width="200" height="316" rx="16" fill="var(--ill-surface)"/>
  <rect x="206" y="78" width="56" height="5" rx="2.5" fill="var(--ill-on-dark)" fill-opacity="0.38"/>
  <rect x="154" y="124" width="160" height="114" rx="12" fill="var(--ill-danger-soft)" stroke="var(--ill-danger)" stroke-width="2"/>
  <rect x="172" y="142" width="56" height="24" rx="6" fill="var(--ill-danger)"/>
  <rect x="184" y="151" width="32" height="6" rx="3" fill="var(--ill-on-positive)"/>
  <rect x="172" y="182" width="124" height="8" rx="4" fill="var(--ill-ink)"/>
  <rect x="172" y="200" width="90" height="7" rx="3.5" fill="var(--ill-ink-muted)"/>
  <rect x="154" y="262" width="160" height="120" rx="12" fill="var(--ill-positive-soft)" stroke="var(--ill-positive)" stroke-width="2"/>
  <circle cx="234" cy="306" r="24" fill="var(--ill-positive)"/>
  <path d="M223 306.5L230.5 314L246 298" stroke="var(--ill-on-positive)" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="182" y="346" width="104" height="8" rx="4" fill="var(--ill-ink)"/>
  <path d="M474 44V174C474 206 498 228 526 228C552 228 572 208 572 184V166" stroke="var(--ill-accent)" stroke-width="5.5" stroke-linecap="round"/>
  <path d="M560 178L572 162L584 178" stroke="var(--ill-accent)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
  <line x1="452" y1="112" x2="496" y2="128" stroke="var(--ill-ink)" stroke-width="4" stroke-linecap="round"/>
  <path d="M578 206L678 242V316C678 372 636 414 578 434C520 414 478 372 478 316V242L578 206Z" fill="var(--ill-surface)" stroke="var(--ill-stroke)" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M578 232L652 259V314C652 356 621 388 578 403C535 388 504 356 504 314V259L578 232Z" fill="var(--ill-panel-dark)"/>
  <path d="M548 318L569 339L612 294" stroke="var(--ill-accent-bright)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`,

  'assets/images/artikel-jejak-privasi.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid meet" fill="none">
  <defs>
    <pattern id="a5-dots" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1" fill="var(--ill-ink)" fill-opacity="0.09"/>
    </pattern>
  </defs>
  <rect width="800" height="500" fill="var(--ill-canvas)"/>
  <rect width="800" height="500" fill="url(#a5-dots)"/>
  <circle cx="210" cy="348" r="102" fill="var(--ill-positive-soft)"/>
  <path d="M104 98C104 88 112 80 122 80H268L296 106H480C490 106 498 114 498 124V352C498 362 490 370 480 370H122C112 370 104 362 104 352V98Z" fill="var(--ill-surface)" stroke="var(--ill-stroke)" stroke-width="2.4"/>
  <rect x="132" y="132" width="110" height="128" rx="12" fill="var(--ill-surface-alt)" stroke="var(--ill-ink)" stroke-opacity="0.2" stroke-width="1.5"/>
  <circle cx="187" cy="176" r="22" fill="var(--ill-ink)"/>
  <path d="M155 236C160 214 172 206 187 206C202 206 214 214 219 236" fill="var(--ill-ink)"/>
  <rect x="266" y="142" width="182" height="12" rx="5" fill="var(--ill-ink)"/>
  <rect x="266" y="168" width="144" height="9" rx="4.5" fill="var(--ill-ink-muted)" fill-opacity="0.58"/>
  <rect x="266" y="196" width="194" height="28" rx="7" fill="var(--ill-accent-soft)" stroke="var(--ill-accent)" stroke-opacity="0.4" stroke-width="1.5"/>
  <g fill="var(--ill-accent)">
    <circle cx="286" cy="210" r="4"/>
    <circle cx="304" cy="210" r="4"/>
    <circle cx="322" cy="210" r="4"/>
    <circle cx="340" cy="210" r="4"/>
    <circle cx="358" cy="210" r="4"/>
    <circle cx="376" cy="210" r="4"/>
    <circle cx="394" cy="210" r="4"/>
  </g>
  <rect x="266" y="242" width="132" height="9" rx="4.5" fill="var(--ill-ink-muted)" fill-opacity="0.58"/>
  <rect x="132" y="294" width="268" height="44" rx="10" fill="var(--ill-panel-dark)"/>
  <rect x="154" y="311" width="144" height="10" rx="5" fill="var(--ill-on-dark)"/>
  <rect x="330" y="309" width="48" height="14" rx="7" fill="var(--ill-accent-bright)"/>
  <circle cx="580" cy="272" r="118" fill="var(--ill-surface)" stroke="var(--ill-stroke)" stroke-width="2.4"/>
  <g stroke="var(--ill-positive)" stroke-width="4" stroke-linecap="round">
    <path d="M530 272C530 244 553 222 580 222C607 222 630 244 630 272C630 298 619 318 602 329"/>
    <path d="M548 272C548 254 562 240 580 240C598 240 612 254 612 272C612 292 603 308 590 318"/>
    <path d="M566 272C566 264 572 258 580 258C588 258 594 264 594 272C594 287 586 302 570 311"/>
    <path d="M542 300C549 314 560 322 576 329"/>
  </g>
  <rect x="444" y="324" width="88" height="94" rx="16" fill="var(--ill-positive)" stroke="var(--ill-surface)" stroke-width="4"/>
  <path d="M470 358V346C470 336 478 328 488 328C498 328 506 336 506 346V358" stroke="var(--ill-on-positive)" stroke-width="5" stroke-linecap="round"/>
  <rect x="462" y="358" width="52" height="40" rx="8" fill="var(--ill-on-positive)"/>
  <circle cx="488" cy="378" r="6" fill="var(--ill-positive)"/>
</svg>`,

  'assets/images/artikel-cyberbullying-kampus.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid meet" fill="none">
  <defs>
    <pattern id="a6-dots" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1" fill="var(--ill-ink)" fill-opacity="0.09"/>
    </pattern>
  </defs>
  <rect width="800" height="500" fill="var(--ill-canvas)"/>
  <rect width="800" height="500" fill="url(#a6-dots)"/>
  <circle cx="548" cy="252" r="168" fill="var(--ill-positive-soft)"/>
  <path d="M84 114H262L242 168H132L102 192V168H84V114Z" fill="var(--ill-danger-soft)" stroke="var(--ill-danger)" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M112 141H220" stroke="var(--ill-danger)" stroke-width="6" stroke-linecap="round"/>
  <path d="M68 224H238L218 278H116L88 302V278H68V224Z" fill="var(--ill-surface)" stroke="var(--ill-stroke)" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M96 251H196" stroke="var(--ill-ink)" stroke-width="6" stroke-linecap="round"/>
  <path d="M96 334H258L240 388H140L114 410V388H96V334Z" fill="var(--ill-accent-soft)" stroke="var(--ill-accent)" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M124 361H214" stroke="var(--ill-accent)" stroke-width="6" stroke-linecap="round"/>
  <path d="M318 82C362 158 362 342 318 418" stroke="var(--ill-ink)" stroke-width="4" stroke-linecap="round"/>
  <path d="M338 102C374 166 374 334 338 398" stroke="var(--ill-positive)" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="7 7"/>
  <rect x="404" y="106" width="308" height="288" rx="18" fill="var(--ill-surface)" stroke="var(--ill-stroke)" stroke-width="2.2"/>
  <circle cx="558" cy="182" r="30" fill="var(--ill-panel-dark)"/>
  <circle cx="558" cy="176" r="10" fill="var(--ill-on-dark)"/>
  <path d="M542 199C545 190 551 187 558 187C565 187 571 190 574 199" fill="var(--ill-on-dark)"/>
  <circle cx="480" cy="278" r="26" fill="var(--ill-accent)"/>
  <circle cx="480" cy="273" r="8.5" fill="var(--ill-on-accent)"/>
  <path d="M466 293C469 285 474 282 480 282C486 282 491 285 494 293" fill="var(--ill-on-accent)"/>
  <circle cx="636" cy="278" r="26" fill="var(--ill-positive)"/>
  <circle cx="636" cy="273" r="8.5" fill="var(--ill-on-positive)"/>
  <path d="M622 293C625 285 630 282 636 282C642 282 647 285 650 293" fill="var(--ill-on-positive)"/>
  <line x1="538" y1="206" x2="496" y2="256" stroke="var(--ill-stroke)" stroke-width="2.2"/>
  <line x1="578" y1="206" x2="620" y2="256" stroke="var(--ill-stroke)" stroke-width="2.2"/>
  <line x1="508" y1="278" x2="608" y2="278" stroke="var(--ill-stroke)" stroke-width="2.2" stroke-dasharray="5 5"/>
  <rect x="448" y="332" width="220" height="34" rx="17" fill="var(--ill-positive-soft)"/>
  <path d="M476 349L484 357L499 341" stroke="var(--ill-positive)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="514" y="345" width="128" height="8" rx="4" fill="var(--ill-ink)"/>
</svg>`,

  'assets/images/artikel-deepfake-ai.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid meet" fill="none">
  <defs>
    <pattern id="a7-dots" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1" fill="var(--ill-ink)" fill-opacity="0.09"/>
    </pattern>
  </defs>
  <rect width="800" height="500" fill="var(--ill-canvas)"/>
  <rect width="800" height="500" fill="url(#a7-dots)"/>
  <rect x="96" y="70" width="396" height="360" rx="18" fill="var(--ill-panel-dark)" stroke="var(--ill-panel-dark-stroke)" stroke-width="1.8"/>
  <path d="M128 122V98H152M436 98H460V122M128 378V402H152M436 402H460V378" stroke="var(--ill-accent-bright)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M294 152C246 152 212 190 212 242C212 294 246 336 294 336V152Z" fill="var(--ill-on-dark)"/>
  <path d="M294 152C342 152 376 190 376 242C376 294 342 336 294 336V152Z" fill="var(--ill-panel-dark-inner)" stroke="var(--ill-accent-bright)" stroke-width="2.5" stroke-dasharray="6 5"/>
  <path d="M294 190L346 212L330 270L294 298M346 212L372 242L330 270M294 242H372" stroke="var(--ill-accent-bright)" stroke-width="1.8"/>
  <circle cx="346" cy="212" r="4.5" fill="var(--ill-accent-bright)"/>
  <circle cx="330" cy="270" r="4.5" fill="var(--ill-accent-bright)"/>
  <circle cx="260" cy="232" r="7.5" fill="var(--ill-panel-dark-inner)"/>
  <path d="M262 276C272 284 282 286 294 286" stroke="var(--ill-panel-dark-inner)" stroke-width="4" stroke-linecap="round"/>
  <line x1="152" y1="244" x2="436" y2="244" stroke="var(--ill-accent)" stroke-width="3"/>
  <rect x="520" y="96" width="194" height="174" rx="16" fill="var(--ill-surface)" stroke="var(--ill-stroke)" stroke-width="2.2"/>
  <rect x="544" y="122" width="88" height="9" rx="4.5" fill="var(--ill-accent)"/>
  <g stroke="var(--ill-ink)" stroke-width="6" stroke-linecap="round">
    <line x1="550" y1="196" x2="550" y2="218"/>
    <line x1="572" y1="176" x2="572" y2="238"/>
    <line x1="594" y1="158" x2="594" y2="254"/>
    <line x1="616" y1="184" x2="616" y2="230"/>
    <line x1="638" y1="164" x2="638" y2="248" stroke="var(--ill-accent)"/>
    <line x1="660" y1="188" x2="660" y2="226" stroke="var(--ill-accent)"/>
    <line x1="682" y1="198" x2="682" y2="216"/>
  </g>
  <rect x="520" y="294" width="194" height="118" rx="16" fill="var(--ill-warning-soft)" stroke="var(--ill-warning)" stroke-width="2.2"/>
  <circle cx="558" cy="353" r="19" fill="var(--ill-warning)"/>
  <path d="M558 344V355M558 362H558.2" stroke="var(--ill-on-positive)" stroke-width="4" stroke-linecap="round"/>
  <rect x="592" y="338" width="98" height="10" rx="5" fill="var(--ill-ink)"/>
  <rect x="592" y="358" width="72" height="8" rx="4" fill="var(--ill-ink-muted)"/>
</svg>`,

  'assets/images/artikel-password-2fa.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid meet" fill="none">
  <defs>
    <pattern id="a8-dots" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1" fill="var(--ill-ink)" fill-opacity="0.09"/>
    </pattern>
  </defs>
  <rect width="800" height="500" fill="var(--ill-canvas)"/>
  <rect width="800" height="500" fill="url(#a8-dots)"/>
  <circle cx="242" cy="252" r="146" fill="var(--ill-positive-soft)"/>
  <path d="M190 218V174C190 140 216 114 250 114C284 114 310 140 310 174V218" stroke="var(--ill-ink)" stroke-width="18" stroke-linecap="round"/>
  <rect x="146" y="208" width="208" height="182" rx="22" fill="var(--ill-panel-dark)" stroke="var(--ill-panel-dark-stroke)" stroke-width="1.8"/>
  <rect x="164" y="226" width="172" height="146" rx="14" fill="var(--ill-panel-dark-inner)" stroke="var(--ill-on-dark)" stroke-opacity="0.16" stroke-width="2"/>
  <circle cx="250" cy="284" r="22" fill="var(--ill-accent-bright)"/>
  <rect x="242" y="298" width="16" height="36" rx="8" fill="var(--ill-accent-bright)"/>
  <rect x="404" y="98" width="298" height="118" rx="16" fill="var(--ill-surface)" stroke="var(--ill-stroke)" stroke-width="2.2"/>
  <rect x="430" y="122" width="102" height="9" rx="4.5" fill="var(--ill-ink-muted)"/>
  <rect x="430" y="148" width="246" height="42" rx="10" fill="var(--ill-surface-alt)"/>
  <g fill="var(--ill-ink)">
    <circle cx="456" cy="169" r="6"/>
    <circle cx="480" cy="169" r="6"/>
    <circle cx="504" cy="169" r="6"/>
    <circle cx="528" cy="169" r="6"/>
    <circle cx="552" cy="169" r="6"/>
    <circle cx="576" cy="169" r="6"/>
    <circle cx="600" cy="169" r="6"/>
  </g>
  <rect x="626" y="161" width="34" height="16" rx="8" fill="var(--ill-positive)"/>
  <rect x="404" y="244" width="298" height="156" rx="16" fill="var(--ill-surface)" stroke="var(--ill-stroke)" stroke-width="2.2"/>
  <rect x="430" y="268" width="84" height="22" rx="11" fill="var(--ill-accent-soft)"/>
  <rect x="446" y="276" width="52" height="6" rx="3" fill="var(--ill-accent)"/>
  <g fill="var(--ill-surface-alt)" stroke="var(--ill-stroke)" stroke-width="1.8">
    <rect x="430" y="308" width="34" height="44" rx="8"/>
    <rect x="472" y="308" width="34" height="44" rx="8"/>
    <rect x="514" y="308" width="34" height="44" rx="8"/>
    <rect x="566" y="308" width="34" height="44" rx="8"/>
    <rect x="608" y="308" width="34" height="44" rx="8"/>
    <rect x="650" y="308" width="34" height="44" rx="8"/>
  </g>
  <circle cx="447" cy="330" r="5" fill="var(--ill-ink)"/>
  <circle cx="489" cy="330" r="5" fill="var(--ill-ink)"/>
  <circle cx="531" cy="330" r="5" fill="var(--ill-ink)"/>
  <circle cx="583" cy="330" r="5" fill="var(--ill-accent)"/>
  <circle cx="625" cy="330" r="5" fill="var(--ill-accent)"/>
  <circle cx="667" cy="330" r="5" fill="var(--ill-accent)"/>
  <rect x="430" y="370" width="174" height="8" rx="4" fill="var(--ill-positive)"/>
</svg>`,

  'assets/images/artikel-misinformasi-clickbait.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid meet" fill="none">
  <defs>
    <pattern id="a9-dots" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1" fill="var(--ill-ink)" fill-opacity="0.09"/>
    </pattern>
  </defs>
  <rect width="800" height="500" fill="var(--ill-canvas)"/>
  <rect width="800" height="500" fill="url(#a9-dots)"/>
  <circle cx="246" cy="210" r="108" fill="var(--ill-warning-soft)" stroke="var(--ill-warning)" stroke-width="2.4"/>
  <circle cx="358" cy="210" r="108" fill="var(--ill-accent-soft)" stroke="var(--ill-accent)" stroke-width="2.4"/>
  <circle cx="302" cy="312" r="108" fill="var(--ill-positive-soft)" stroke="var(--ill-positive)" stroke-width="2.4"/>
  <circle cx="302" cy="244" r="24" fill="var(--ill-panel-dark)"/>
  <path d="M302 234V246M302 253H302.2" stroke="var(--ill-on-dark)" stroke-width="4" stroke-linecap="round"/>
  <rect x="498" y="92" width="214" height="138" rx="16" fill="var(--ill-surface)" stroke="var(--ill-stroke)" stroke-width="2.2"/>
  <rect x="522" y="116" width="96" height="22" rx="11" fill="var(--ill-accent)"/>
  <rect x="538" y="124" width="64" height="6" rx="3" fill="var(--ill-on-accent)"/>
  <rect x="522" y="156" width="164" height="11" rx="5" fill="var(--ill-ink)"/>
  <rect x="522" y="178" width="128" height="11" rx="5" fill="var(--ill-ink)"/>
  <rect x="522" y="200" width="92" height="8" rx="4" fill="var(--ill-ink-muted)"/>
  <line x1="605" y1="266" x2="605" y2="408" stroke="var(--ill-ink)" stroke-width="4" stroke-linecap="round"/>
  <line x1="556" y1="408" x2="654" y2="408" stroke="var(--ill-ink)" stroke-width="6" stroke-linecap="round"/>
  <line x1="520" y1="302" x2="690" y2="284" stroke="var(--ill-ink)" stroke-width="4" stroke-linecap="round"/>
  <path d="M526 302L504 352H548L526 302Z" fill="var(--ill-accent-soft)" stroke="var(--ill-accent)" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M684 284L662 334H706L684 284Z" fill="var(--ill-positive-soft)" stroke="var(--ill-positive)" stroke-width="2.4" stroke-linejoin="round"/>
</svg>`,

  'assets/images/artikel-hak-cipta-sitasi.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid meet" fill="none">
  <defs>
    <pattern id="a10-dots" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1" fill="var(--ill-ink)" fill-opacity="0.09"/>
    </pattern>
  </defs>
  <rect width="800" height="500" fill="var(--ill-canvas)"/>
  <rect width="800" height="500" fill="url(#a10-dots)"/>
  <circle cx="608" cy="170" r="110" fill="var(--ill-accent-soft)"/>
  <rect x="104" y="80" width="420" height="340" rx="18" fill="var(--ill-surface)" stroke="var(--ill-stroke)" stroke-width="2.2"/>
  <path d="M144 162C144 140 158 124 180 120V136C168 139 163 146 163 154H180V184H144V162ZM194 162C194 140 208 124 230 120V136C218 139 213 146 213 154H230V184H194V162Z" fill="var(--ill-accent)"/>
  <rect x="260" y="130" width="224" height="12" rx="5" fill="var(--ill-ink)"/>
  <rect x="260" y="154" width="186" height="12" rx="5" fill="var(--ill-ink)"/>
  <rect x="144" y="216" width="340" height="9" rx="4.5" fill="var(--ill-ink-muted)" fill-opacity="0.58"/>
  <rect x="144" y="236" width="312" height="9" rx="4.5" fill="var(--ill-ink-muted)" fill-opacity="0.58"/>
  <rect x="144" y="256" width="272" height="9" rx="4.5" fill="var(--ill-ink-muted)" fill-opacity="0.58"/>
  <line x1="144" y1="296" x2="484" y2="296" stroke="var(--ill-ink)" stroke-opacity="0.16" stroke-width="1.5"/>
  <rect x="144" y="316" width="46" height="16" rx="4" fill="var(--ill-positive-soft)"/>
  <rect x="204" y="320" width="246" height="8" rx="4" fill="var(--ill-ink)" fill-opacity="0.72"/>
  <rect x="144" y="346" width="46" height="16" rx="4" fill="var(--ill-accent-soft)"/>
  <rect x="204" y="350" width="208" height="8" rx="4" fill="var(--ill-ink)" fill-opacity="0.72"/>
  <rect x="144" y="376" width="46" height="16" rx="4" fill="var(--ill-warning-soft)"/>
  <rect x="204" y="380" width="226" height="8" rx="4" fill="var(--ill-ink)" fill-opacity="0.72"/>
  <circle cx="608" cy="174" r="76" fill="var(--ill-panel-dark)" stroke="var(--ill-panel-dark-stroke)" stroke-width="1.8"/>
  <circle cx="608" cy="174" r="56" stroke="var(--ill-on-dark)" stroke-width="5"/>
  <path d="M628 154C617 144 599 145 590 156C581 167 581 182 590 192C599 203 617 204 628 194" stroke="var(--ill-accent-bright)" stroke-width="10" stroke-linecap="round"/>
  <path d="M556 390L586 306L666 276L636 358L556 390Z" fill="var(--ill-surface)" stroke="var(--ill-stroke)" stroke-width="2.2" stroke-linejoin="round"/>
  <line x1="556" y1="390" x2="612" y2="334" stroke="var(--ill-accent)" stroke-width="3"/>
  <circle cx="612" cy="334" r="7" fill="var(--ill-accent)"/>
</svg>`,
};
