window.HS401_DIAGRAMS = {
  self_exploration: {
    title: "1. Process of Self-Exploration (Proposal Verification Loop)",
    caption: "Every statement is a Proposal verified via (1) Natural Acceptance and (2) Experiential Validation (Behaviour → Mutual Happiness; Work → Mutual Prosperity) → Right Understanding.",
    svg: `<svg class="cbt-svg" viewBox="0 0 720 340" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arr-c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#38bdf8"/></marker>
        <marker id="arr-y" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#fbbf24"/></marker>
        <marker id="arr-m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#f472b6"/></marker>
        <marker id="arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#34d399"/></marker>
      </defs>
      <rect x="240" y="14" width="240" height="48" rx="8" fill="#0f2940" stroke="#38bdf8" stroke-width="1.8"/>
      <text x="360" y="35" text-anchor="middle" fill="#38bdf8" font-size="14" font-weight="700">PROPOSAL</text>
      <text x="360" y="52" text-anchor="middle" fill="#cbd5e1" font-size="11">(Do not assume true or false)</text>

      <!-- Left: Natural Acceptance -->
      <circle cx="145" cy="94" r="14" fill="#3b2f0b" stroke="#fbbf24" stroke-width="1.6"/>
      <text x="145" y="99" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="700">1</text>
      <rect x="38" y="122" width="214" height="84" rx="8" fill="#231d0a" stroke="#fbbf24" stroke-width="1.5"/>
      <text x="145" y="146" text-anchor="middle" fill="#fbbf24" font-size="12.5" font-weight="700">Verify on Basis of</text>
      <text x="145" y="164" text-anchor="middle" fill="#fbbf24" font-size="12.5" font-weight="700">Natural Acceptance</text>
      <text x="145" y="184" text-anchor="middle" fill="#cbd5e1" font-size="10.5">Innate &amp; invariant across</text>
      <text x="145" y="198" text-anchor="middle" fill="#cbd5e1" font-size="10.5">time, space &amp; person</text>

      <path d="M240,38 Q145,42 145,78" fill="none" stroke="#fbbf24" stroke-width="1.8" marker-end="url(#arr-y)"/>
      <line x1="145" y1="108" x2="145" y2="120" stroke="#fbbf24" stroke-width="1.8" marker-end="url(#arr-y)"/>
      <path d="M145,206 Q145,296 238,298" fill="none" stroke="#fbbf24" stroke-width="1.8" marker-end="url(#arr-y)"/>

      <!-- Right: Experiential Validation -->
      <circle cx="548" cy="86" r="14" fill="#3a1228" stroke="#f472b6" stroke-width="1.6"/>
      <text x="548" y="91" text-anchor="middle" fill="#f472b6" font-size="12" font-weight="700">2</text>
      <rect x="430" y="110" width="236" height="44" rx="8" fill="#2a1120" stroke="#f472b6" stroke-width="1.5"/>
      <text x="548" y="129" text-anchor="middle" fill="#f472b6" font-size="12.5" font-weight="700">Experiential Validation</text>
      <text x="548" y="145" text-anchor="middle" fill="#cbd5e1" font-size="10.5">Live according to the proposal</text>

      <rect x="394" y="176" width="142" height="44" rx="6" fill="#0d2438" stroke="#38bdf8" stroke-width="1.4"/>
      <text x="465" y="195" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="700">(2a) Behaviour</text>
      <text x="465" y="211" text-anchor="middle" fill="#cbd5e1" font-size="10.5">with Human Beings</text>

      <rect x="554" y="176" width="142" height="44" rx="6" fill="#0b291f" stroke="#34d399" stroke-width="1.4"/>
      <text x="625" y="195" text-anchor="middle" fill="#34d399" font-size="11.5" font-weight="700">(2b) Work</text>
      <text x="625" y="211" text-anchor="middle" fill="#cbd5e1" font-size="10.5">with Rest of Nature</text>

      <rect x="394" y="236" width="142" height="32" rx="6" fill="#0d2438" stroke="#38bdf8" stroke-width="1.4"/>
      <text x="465" y="256" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="700">Mutual Happiness</text>

      <rect x="554" y="236" width="142" height="32" rx="6" fill="#0b291f" stroke="#34d399" stroke-width="1.4"/>
      <text x="625" y="256" text-anchor="middle" fill="#34d399" font-size="11.5" font-weight="700">Mutual Prosperity</text>

      <path d="M480,38 Q548,42 548,70" fill="none" stroke="#f472b6" stroke-width="1.8" marker-end="url(#arr-m)"/>
      <line x1="548" y1="100" x2="548" y2="108" stroke="#f472b6" stroke-width="1.8" marker-end="url(#arr-m)"/>
      <path d="M548,154 L548,164 L465,164 L465,174" fill="none" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#arr-c)"/>
      <path d="M548,154 L548,164 L625,164 L625,174" fill="none" stroke="#34d399" stroke-width="1.6" marker-end="url(#arr-g)"/>
      <line x1="465" y1="220" x2="465" y2="234" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#arr-c)"/>
      <line x1="625" y1="220" x2="625" y2="234" stroke="#34d399" stroke-width="1.6" marker-end="url(#arr-g)"/>
      <path d="M465,268 Q465,296 482,298" fill="none" stroke="#38bdf8" stroke-width="1.6"/>
      <path d="M625,268 Q625,302 484,300" fill="none" stroke="#34d399" stroke-width="1.8" marker-end="url(#arr-g)"/>

      <!-- Bottom: Right Understanding -->
      <rect x="240" y="276" width="240" height="48" rx="8" fill="#0b291f" stroke="#34d399" stroke-width="1.9"/>
      <text x="360" y="297" text-anchor="middle" fill="#34d399" font-size="14" font-weight="700">RIGHT UNDERSTANDING</text>
      <text x="360" y="314" text-anchor="middle" fill="#cbd5e1" font-size="10.5">Assurance · Satisfaction · Universality</text>
    </svg>`
  },

  human_animal_cons: {
    title: "2. Human Consciousness (1–2–3 Priority) vs. Animal Consciousness",
    caption: "Living for all 3 in order (1. Right Understanding → 2. Relationship → 3. Physical Facility) yields Mutual Happiness & Mutual Prosperity; Physical Facility alone yields Unhappiness & Deprivation.",
    svg: `<svg class="cbt-svg" viewBox="0 0 760 330" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="ha-c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#38bdf8"/></marker>
        <marker id="ha-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#34d399"/></marker>
        <marker id="ha-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#fb7185"/></marker>
      </defs>
      <!-- LEFT: HUMAN CONSCIOUSNESS -->
      <text x="190" y="24" text-anchor="middle" fill="#34d399" font-size="14" font-weight="700">(a) Human Consciousness (Manav Chetna)</text>
      <rect x="18" y="36" width="344" height="196" rx="16" fill="none" stroke="#34d399" stroke-width="1.4" stroke-opacity="0.55"/>

      <rect x="98" y="52" width="184" height="52" rx="7" fill="#2c1030" stroke="#f472b6" stroke-width="1.6"/>
      <circle cx="98" cy="52" r="11" fill="#fbbf24"/><text x="98" y="56" text-anchor="middle" fill="#111" font-size="11" font-weight="800">1</text>
      <text x="190" y="74" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="700">RIGHT UNDERSTANDING</text>
      <text x="190" y="92" text-anchor="middle" fill="#f472b6" font-size="10.5">(Samajh) in the Self</text>

      <rect x="30" y="146" width="150" height="64" rx="7" fill="#0d2538" stroke="#38bdf8" stroke-width="1.6"/>
      <circle cx="30" cy="146" r="11" fill="#fbbf24"/><text x="30" y="150" text-anchor="middle" fill="#111" font-size="11" font-weight="800">2</text>
      <text x="105" y="169" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="700">RELATIONSHIP</text>
      <text x="105" y="185" text-anchor="middle" fill="#38bdf8" font-size="10">(Sambandh)</text>
      <text x="105" y="200" text-anchor="middle" fill="#cbd5e1" font-size="10">with Human Beings</text>

      <rect x="200" y="146" width="150" height="64" rx="7" fill="#0b2b20" stroke="#34d399" stroke-width="1.6"/>
      <circle cx="200" cy="146" r="11" fill="#fbbf24"/><text x="200" y="150" text-anchor="middle" fill="#111" font-size="11" font-weight="800">3</text>
      <text x="275" y="169" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="700">PHYSICAL FACILITY</text>
      <text x="275" y="185" text-anchor="middle" fill="#34d399" font-size="10">(Suvidha)</text>
      <text x="275" y="200" text-anchor="middle" fill="#cbd5e1" font-size="10">with Rest of Nature</text>

      <line x1="165" y1="104" x2="115" y2="144" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#ha-c)"/>
      <line x1="215" y1="104" x2="265" y2="144" stroke="#34d399" stroke-width="1.6" marker-end="url(#ha-g)"/>
      <line x1="105" y1="210" x2="105" y2="266" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#ha-c)"/>
      <line x1="275" y1="210" x2="275" y2="266" stroke="#34d399" stroke-width="1.8" marker-end="url(#ha-g)"/>

      <text x="105" y="286" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">MUTUAL HAPPINESS</text>
      <text x="105" y="303" text-anchor="middle" fill="#94a3b8" font-size="10.5">(Ubhay Sukh)</text>
      <text x="275" y="286" text-anchor="middle" fill="#34d399" font-size="12" font-weight="700">MUTUAL PROSPERITY</text>
      <text x="275" y="303" text-anchor="middle" fill="#94a3b8" font-size="10.5">(Ubhay Samriddhi)</text>

      <!-- RIGHT: ANIMAL CONSCIOUSNESS -->
      <line x1="382" y1="18" x2="382" y2="314" stroke="#334155" stroke-dasharray="4 4"/>
      <text x="570" y="24" text-anchor="middle" fill="#fb7185" font-size="14" font-weight="700">(b) Animal Consciousness (Jeev Chetna)</text>

      <rect x="478" y="52" width="184" height="52" rx="7" fill="#1e293b" stroke="#64748b" stroke-dasharray="4 3" stroke-width="1.4"/>
      <circle cx="478" cy="52" r="11" fill="#fbbf24"/><text x="478" y="56" text-anchor="middle" fill="#111" font-size="11" font-weight="800">?</text>
      <text x="570" y="74" text-anchor="middle" fill="#94a3b8" font-size="11.5" font-weight="700">RIGHT UNDERSTANDING</text>
      <text x="570" y="92" text-anchor="middle" fill="#fb7185" font-size="11" font-weight="700">MISSING</text>

      <rect x="410" y="146" width="150" height="64" rx="7" fill="#1e293b" stroke="#64748b" stroke-dasharray="4 3" stroke-width="1.4"/>
      <circle cx="410" cy="146" r="11" fill="#fbbf24"/><text x="410" y="150" text-anchor="middle" fill="#111" font-size="11" font-weight="800">?</text>
      <text x="485" y="172" text-anchor="middle" fill="#94a3b8" font-size="11.5" font-weight="700">RELATIONSHIP</text>
      <text x="485" y="192" text-anchor="middle" fill="#fb7185" font-size="11" font-weight="700">MISSING</text>

      <rect x="572" y="138" width="166" height="80" rx="12" fill="none" stroke="#fb7185" stroke-width="2"/>
      <rect x="580" y="146" width="150" height="64" rx="7" fill="#3a121e" stroke="#fb7185" stroke-width="1.6"/>
      <circle cx="580" cy="146" r="11" fill="#fbbf24"/><text x="580" y="150" text-anchor="middle" fill="#111" font-size="11" font-weight="800">1</text>
      <text x="655" y="169" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="700">PHYSICAL FACILITY</text>
      <text x="655" y="185" text-anchor="middle" fill="#fb7185" font-size="10.5" font-weight="700">ONLY</text>
      <text x="655" y="200" text-anchor="middle" fill="#cbd5e1" font-size="10">with Rest of Nature</text>

      <line x1="485" y1="210" x2="485" y2="266" stroke="#fb7185" stroke-width="1.8" marker-end="url(#ha-r)"/>
      <line x1="655" y1="210" x2="655" y2="266" stroke="#fb7185" stroke-width="1.8" marker-end="url(#ha-r)"/>

      <text x="485" y="286" text-anchor="middle" fill="#fb7185" font-size="12" font-weight="700">UNHAPPINESS</text>
      <text x="485" y="303" text-anchor="middle" fill="#94a3b8" font-size="10">Making Others Unhappy</text>
      <text x="655" y="286" text-anchor="middle" fill="#fb7185" font-size="12" font-weight="700">DEPRIVATION</text>
      <text x="655" y="303" text-anchor="middle" fill="#94a3b8" font-size="10">Exploiting &amp; Depriving</text>
    </svg>`
  },

  transformation_chain: {
    title: "3. Holistic Development: Transformation via Education–Sanskar",
    caption: "Holistic Development (Sankraman/Vikas) means transforming from Animal Consciousness to Human Consciousness through Human Education–Sanskar.",
    svg: `<svg class="cbt-svg" viewBox="0 0 740 245" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="tr-y" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#fbbf24"/></marker>
        <marker id="tr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#34d399"/></marker>
      </defs>
      <rect x="20" y="24" width="205" height="122" rx="10" fill="#33111c" stroke="#fb7185" stroke-width="1.6"/>
      <text x="122" y="50" text-anchor="middle" fill="#fb7185" font-size="13" font-weight="700">Animal Consciousness</text>
      <text x="122" y="74" text-anchor="middle" fill="#e2e8f0" font-size="11">Physical Facility Only</text>
      <text x="122" y="96" text-anchor="middle" fill="#cbd5e1" font-size="11">→ Unhappiness &amp; Deprivation</text>
      <text x="122" y="118" text-anchor="middle" fill="#cbd5e1" font-size="11">→ Inhuman Society</text>

      <rect x="268" y="16" width="204" height="138" rx="10" fill="#2a2109" stroke="#fbbf24" stroke-width="1.8"/>
      <text x="370" y="42" text-anchor="middle" fill="#fbbf24" font-size="13" font-weight="700">Holistic Development</text>
      <text x="370" y="60" text-anchor="middle" fill="#fde68a" font-size="11">Role of Education–Sanskar:</text>
      <text x="370" y="84" text-anchor="middle" fill="#f8fafc" font-size="11">1. Right Understanding</text>
      <text x="370" y="106" text-anchor="middle" fill="#f8fafc" font-size="11">2. Capacity for Relationship</text>
      <text x="370" y="128" text-anchor="middle" fill="#f8fafc" font-size="11">3. Sustainable Prosperity Skills</text>

      <rect x="515" y="24" width="205" height="122" rx="10" fill="#0b291f" stroke="#34d399" stroke-width="1.6"/>
      <text x="617" y="50" text-anchor="middle" fill="#34d399" font-size="13" font-weight="700">Human Consciousness</text>
      <text x="617" y="74" text-anchor="middle" fill="#e2e8f0" font-size="11">Values + Guided Skills</text>
      <text x="617" y="96" text-anchor="middle" fill="#cbd5e1" font-size="11">→ Definite Human Conduct</text>
      <text x="617" y="118" text-anchor="middle" fill="#cbd5e1" font-size="11">→ Universal Human Order</text>

      <line x1="225" y1="85" x2="265" y2="85" stroke="#fbbf24" stroke-width="2.2" marker-end="url(#tr-y)"/>
      <line x1="472" y1="85" x2="512" y2="85" stroke="#34d399" stroke-width="2.2" marker-end="url(#tr-g)"/>

      <rect x="20" y="176" width="700" height="48" rx="8" fill="#0d2238" stroke="#38bdf8" stroke-width="1.2"/>
      <text x="370" y="197" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="700">Human Education → Human Consciousness → Human Values</text>
      <text x="370" y="214" text-anchor="middle" fill="#cbd5e1" font-size="11.5">→ Human Conduct → Human Character → Humane Society</text>
    </svg>`
  },

  four_orders_cycle: {
    title: "4. Mutual Fulfilment Cycle Among the Four Orders of Nature",
    caption: "Physical, Bio, and Animal orders are inherently cyclic and mutually enriching; Human Order completes the cycle (✓) once guided by Right Understanding.",
    svg: `<svg class="cbt-svg" viewBox="0 0 700 350" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="fo-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#34d399"/></marker>
        <marker id="fo-c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#38bdf8"/></marker>
        <marker id="fo-y" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#fbbf24"/></marker>
        <marker id="fo-o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#fb7185"/></marker>
      </defs>
      <ellipse cx="350" cy="58" rx="108" ry="38" fill="#0b291f" stroke="#34d399" stroke-width="1.8"/>
      <text x="350" y="53" text-anchor="middle" fill="#34d399" font-size="13" font-weight="700">Bio Order (Pran)</text>
      <text x="350" y="70" text-anchor="middle" fill="#cbd5e1" font-size="11">Plants, Trees</text>

      <ellipse cx="132" cy="174" rx="106" ry="40" fill="#0d2438" stroke="#38bdf8" stroke-width="1.8"/>
      <text x="132" y="168" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="700">Physical Order</text>
      <text x="132" y="185" text-anchor="middle" fill="#cbd5e1" font-size="11">Soil, Water, Air, Metal</text>

      <ellipse cx="568" cy="174" rx="106" ry="40" fill="#2a2109" stroke="#fbbf24" stroke-width="1.8"/>
      <text x="568" y="168" text-anchor="middle" fill="#fbbf24" font-size="13" font-weight="700">Animal Order (Jeev)</text>
      <text x="568" y="185" text-anchor="middle" fill="#cbd5e1" font-size="11">Animals, Birds</text>

      <ellipse cx="350" cy="292" rx="116" ry="38" fill="#2e112e" stroke="#f472b6" stroke-width="1.8"/>
      <text x="350" y="287" text-anchor="middle" fill="#f472b6" font-size="13" font-weight="700">Human Order (Gyan)</text>
      <text x="350" y="304" text-anchor="middle" fill="#cbd5e1" font-size="11">Self (I) + Human Body</text>

      <!-- Solid inherent cyclic arrows -->
      <path d="M245,58 Q148,66 136,132" fill="none" stroke="#34d399" stroke-width="1.7" marker-end="url(#fo-g)"/>
      <path d="M188,139 Q235,104 275,88" fill="none" stroke="#38bdf8" stroke-width="1.7" marker-end="url(#fo-c)"/>
      <path d="M455,58 Q552,66 564,132" fill="none" stroke="#34d399" stroke-width="1.7" marker-end="url(#fo-g)"/>
      <path d="M512,139 Q465,104 425,88" fill="none" stroke="#fbbf24" stroke-width="1.7" marker-end="url(#fo-y)"/>
      <line x1="240" y1="165" x2="458" y2="165" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#fo-c)"/>
      <line x1="460" y1="183" x2="242" y2="183" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#fo-y)"/>

      <!-- Into Human -->
      <path d="M135,214 Q146,282 232,290" fill="none" stroke="#38bdf8" stroke-width="1.7" marker-end="url(#fo-c)"/>
      <path d="M565,214 Q554,282 468,290" fill="none" stroke="#fbbf24" stroke-width="1.7" marker-end="url(#fo-y)"/>
      <line x1="338" y1="96" x2="338" y2="252" stroke="#34d399" stroke-width="1.7" marker-end="url(#fo-g)"/>

      <!-- Out of Human (dashed ? / checkmark) -->
      <path d="M276,262 Q232,240 198,210" fill="none" stroke="#fb7185" stroke-dasharray="5 4" stroke-width="1.8" marker-end="url(#fo-o)"/>
      <text x="234" y="242" text-anchor="middle" fill="#fb7185" font-size="12" font-weight="700">? / ✓</text>

      <path d="M424,262 Q468,240 502,210" fill="none" stroke="#fb7185" stroke-dasharray="5 4" stroke-width="1.8" marker-end="url(#fo-o)"/>
      <text x="466" y="242" text-anchor="middle" fill="#fb7185" font-size="12" font-weight="700">? / ✓</text>

      <line x1="362" y1="254" x2="362" y2="98" stroke="#fb7185" stroke-dasharray="5 4" stroke-width="1.8" marker-end="url(#fo-o)"/>
      <text x="385" y="220" text-anchor="middle" fill="#fb7185" font-size="12" font-weight="700">? / ✓</text>
    </svg>`
  },

  nature_pyramid: {
    title: "5. Nature's Abundance, Quantity, Dependence & Conduct Pyramid",
    caption: "Quantity hierarchy: Physical >> Bio >> Animal >> Human. Every higher order depends on all preceding orders; only the Human Order has indefinite conduct without Right Understanding.",
    svg: `<svg class="cbt-svg" viewBox="0 0 720 310" xmlns="http://www.w3.org/2000/svg">
      <polygon points="360,22 426,90 294,90" fill="#3a122e" stroke="#f472b6" stroke-width="1.6"/>
      <polygon points="294,90 426,90 486,154 234,154" fill="#2e2309" stroke="#fbbf24" stroke-width="1.6"/>
      <polygon points="234,154 486,154 546,218 174,218" fill="#0b2b20" stroke="#34d399" stroke-width="1.6"/>
      <polygon points="174,218 546,218 606,282 114,282" fill="#0d2438" stroke="#38bdf8" stroke-width="1.6"/>

      <text x="360" y="65" text-anchor="middle" fill="#f472b6" font-size="12" font-weight="700">Human</text>
      <text x="360" y="80" text-anchor="middle" fill="#f472b6" font-size="12" font-weight="700">Order</text>
      <text x="360" y="128" text-anchor="middle" fill="#fbbf24" font-size="13.5" font-weight="700">Animal Order</text>
      <text x="360" y="192" text-anchor="middle" fill="#34d399" font-size="14" font-weight="700">Bio Order</text>
      <text x="360" y="256" text-anchor="middle" fill="#38bdf8" font-size="14.5" font-weight="700">Physical Order</text>

      <!-- Left Notes -->
      <text x="16" y="62" fill="#38bdf8" font-size="12" font-weight="700">Quantity Hierarchy:</text>
      <text x="16" y="80" fill="#e2e8f0" font-size="11.5">Physical ≫ Bio ≫ Animal ≫ Human</text>
      <text x="16" y="126" fill="#34d399" font-size="12" font-weight="700">Dependence:</text>
      <text x="16" y="144" fill="#cbd5e1" font-size="11">Each order depends on</text>
      <text x="16" y="159" fill="#cbd5e1" font-size="11">ALL preceding orders</text>
      <text x="16" y="206" fill="#fbbf24" font-size="12" font-weight="700">Abundance Rule:</text>
      <text x="16" y="224" fill="#cbd5e1" font-size="11">Need is limited;</text>
      <text x="16" y="239" fill="#cbd5e1" font-size="11">Availability ≫ Need</text>

      <!-- Right Notes -->
      <text x="530" y="66" fill="#fb7185" font-size="12" font-weight="700">Indefinite Conduct</text>
      <text x="530" y="82" fill="#cbd5e1" font-size="11">(Self operating on assuming</text>
      <text x="530" y="96" fill="#cbd5e1" font-size="11">without knowing)</text>
      <text x="562" y="182" fill="#34d399" font-size="12" font-weight="700">Definite Conduct</text>
      <text x="562" y="198" fill="#cbd5e1" font-size="11">(Self-regulated in</text>
      <text x="562" y="213" fill="#cbd5e1" font-size="11">nature automatically)</text>
    </svg>`
  },

  existence_hierarchy: {
    title: "6. Existence = Co-existence = Units Submerged in Space",
    caption: "Material units undergo cyclic composition–decomposition (no development); Consciousness in Human Order develops linearly to Activity Completeness & Conduct Completeness.",
    svg: `<svg class="cbt-svg" viewBox="0 0 760 390" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="ex-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#38bdf8"/></marker>
        <marker id="ex-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#34d399"/></marker>
      </defs>
      <rect x="90" y="12" width="580" height="36" rx="7" fill="#0d2538" stroke="#38bdf8" stroke-width="1.8"/>
      <text x="380" y="35" text-anchor="middle" fill="#38bdf8" font-size="13.5" font-weight="700">EXISTENCE = CO-EXISTENCE = UNITS SUBMERGED IN SPACE</text>

      <rect x="70" y="68" width="250" height="44" rx="7" fill="#0b2b20" stroke="#34d399" stroke-width="1.6"/>
      <text x="195" y="87" text-anchor="middle" fill="#34d399" font-size="12.5" font-weight="700">Units (Nature / Prakriti)</text>
      <text x="195" y="103" text-anchor="middle" fill="#cbd5e1" font-size="10">Limited · Active · Energised · Self-Organised</text>

      <rect x="440" y="68" width="250" height="44" rx="7" fill="#2e112e" stroke="#f472b6" stroke-width="1.6"/>
      <text x="565" y="87" text-anchor="middle" fill="#f472b6" font-size="12.5" font-weight="700">Space (All-Pervading / Shunya)</text>
      <text x="565" y="103" text-anchor="middle" fill="#cbd5e1" font-size="10">Unlimited · No Activity · Ever-Present</text>

      <path d="M380,48 L380,58 L195,58 L195,66" fill="none" stroke="#38bdf8" stroke-width="1.5" marker-end="url(#ex-a)"/>
      <path d="M380,48 L380,58 L565,58 L565,66" fill="none" stroke="#38bdf8" stroke-width="1.5" marker-end="url(#ex-a)"/>

      <!-- Material vs Consciousness -->
      <rect x="36" y="134" width="290" height="40" rx="6" fill="#2c2209" stroke="#fbbf24" stroke-width="1.5"/>
      <text x="181" y="152" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="700">Material (Jad)</text>
      <text x="181" y="167" text-anchor="middle" fill="#cbd5e1" font-size="10">Temporary · Recognizing, Fulfilling</text>

      <rect x="380" y="134" width="340" height="40" rx="6" fill="#0d2538" stroke="#38bdf8" stroke-width="1.5"/>
      <text x="550" y="152" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">Consciousness / Self (Chaitanya)</text>
      <text x="550" y="167" text-anchor="middle" fill="#cbd5e1" font-size="10">Continuous · Knowing, Assuming, Recog., Fulfilling</text>

      <path d="M195,112 L195,123 L181,123 L181,132" fill="none" stroke="#34d399" stroke-width="1.5" marker-end="url(#ex-g)"/>
      <path d="M195,112 L195,123 L550,123 L550,132" fill="none" stroke="#34d399" stroke-width="1.5" marker-end="url(#ex-g)"/>

      <!-- Physical & Bio Chains -->
      <rect x="28" y="196" width="128" height="26" rx="5" fill="#382a0a" stroke="#fbbf24"/><text x="92" y="213" text-anchor="middle" fill="#fbbf24" font-size="11.5" font-weight="700">Physical Order</text>
      <text x="92" y="240" text-anchor="middle" fill="#e2e8f0" font-size="11">Atom → Molecule</text>
      <text x="92" y="258" text-anchor="middle" fill="#e2e8f0" font-size="11">→ Mol. Structure</text>
      <text x="92" y="276" text-anchor="middle" fill="#e2e8f0" font-size="11">→ Lump / Fluid</text>

      <rect x="190" y="196" width="132" height="26" rx="5" fill="#0b2b20" stroke="#34d399"/><text x="256" y="213" text-anchor="middle" fill="#34d399" font-size="11.5" font-weight="700">Bio Order</text>
      <text x="256" y="240" text-anchor="middle" fill="#e2e8f0" font-size="11">Cell → Plant</text>
      <text x="256" y="258" text-anchor="middle" fill="#e2e8f0" font-size="11">→ Animal Body</text>
      <text x="256" y="276" text-anchor="middle" fill="#e2e8f0" font-size="11">→ Human Body</text>

      <text x="174" y="318" text-anchor="middle" fill="#fb7185" font-size="12" font-weight="700">Cyclic (No Development)</text>
      <text x="174" y="335" text-anchor="middle" fill="#94a3b8" font-size="10.5">Composition–Decomposition</text>

      <!-- Animal & Human Orders -->
      <rect x="378" y="206" width="144" height="34" rx="6" fill="#33180b" stroke="#fb923c" stroke-width="1.5"/>
      <text x="450" y="227" text-anchor="middle" fill="#fb923c" font-size="12" font-weight="700">Animal Order</text>

      <rect x="546" y="206" width="176" height="34" rx="6" fill="#2e112e" stroke="#f472b6" stroke-width="1.6"/>
      <text x="634" y="227" text-anchor="middle" fill="#f472b6" font-size="12" font-weight="700">Human Order</text>

      <path d="M550,174 L550,190 L450,190 L450,204" fill="none" stroke="#38bdf8" stroke-width="1.5" marker-end="url(#ex-a)"/>
      <path d="M550,174 L550,190 L634,190 L634,204" fill="none" stroke="#38bdf8" stroke-width="1.5" marker-end="url(#ex-a)"/>

      <rect x="524" y="264" width="218" height="40" rx="6" fill="#2e112e" stroke="#f472b6"/>
      <text x="633" y="281" text-anchor="middle" fill="#f472b6" font-size="11" font-weight="700">Activity Completeness</text>
      <text x="633" y="296" text-anchor="middle" fill="#cbd5e1" font-size="10">(Kriya-Purnata via Right Understanding)</text>

      <rect x="524" y="324" width="218" height="44" rx="6" fill="#0b2b20" stroke="#34d399" stroke-width="1.6"/>
      <text x="633" y="342" text-anchor="middle" fill="#34d399" font-size="11" font-weight="700">Conduct Completeness</text>
      <text x="633" y="358" text-anchor="middle" fill="#cbd5e1" font-size="10">(Acharan-Purnata · Linear Development)</text>

      <line x1="634" y1="240" x2="634" y2="262" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#ex-a)"/>
      <line x1="634" y1="304" x2="634" y2="322" stroke="#34d399" stroke-width="1.6" marker-end="url(#ex-g)"/>
    </svg>`
  },

  self_b1_b2_matrix: {
    title: "7. Pure Self vs. Deluded Self (B1 & B2 5-Power Matrix)",
    caption: "Block B1 (Realization, Understanding, Contemplation) guides Block B2 (Imaging, Analysing–Comparing, Selecting–Tasting) in a Pure Self; in a Deluded Self, B2 is driven by Preconditioning & Sensation.",
    svg: `<svg class="cbt-svg" viewBox="0 0 740 330" xmlns="http://www.w3.org/2000/svg">
      <rect x="16" y="14" width="144" height="34" fill="#0d2538" stroke="#38bdf8"/><text x="88" y="36" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">Power (Shakti)</text>
      <rect x="160" y="14" width="165" height="34" fill="#0d2538" stroke="#38bdf8"/><text x="242" y="36" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">Dynamic (Gati)</text>
      <rect x="325" y="14" width="175" height="34" fill="#0d2538" stroke="#38bdf8"/><text x="412" y="36" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">State (Sthiti)</text>
      <rect x="500" y="14" width="224" height="34" fill="#0d2538" stroke="#38bdf8"/><text x="612" y="36" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">Pure Self (B1 Guided)</text>

      <!-- Rows 1-2 B1 -->
      <rect x="16" y="48" width="144" height="40" fill="#111827" stroke="#475569"/><text x="88" y="72" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-weight="700">1. Awakened</text>
      <rect x="160" y="48" width="165" height="40" fill="#331136" stroke="#c084fc"/><text x="242" y="72" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="700">Authentication (Praman)</text>
      <rect x="325" y="48" width="175" height="40" fill="#331136" stroke="#c084fc"/><text x="412" y="72" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="700">Realization [B1]</text>
      <rect x="500" y="48" width="224" height="40" fill="#331136" stroke="#c084fc"/><text x="612" y="72" text-anchor="middle" fill="#e9d5ff" font-size="11">Co-existence (Sah-Astitva)</text>

      <rect x="16" y="88" width="144" height="40" fill="#111827" stroke="#475569"/><text x="88" y="112" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-weight="700">2. Awakened</text>
      <rect x="160" y="88" width="165" height="40" fill="#331136" stroke="#c084fc"/><text x="242" y="112" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="700">Determination (Sankalp)</text>
      <rect x="325" y="88" width="175" height="40" fill="#331136" stroke="#c084fc"/><text x="412" y="112" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="700">Understanding (Bodh)</text>
      <rect x="500" y="88" width="224" height="40" fill="#331136" stroke="#c084fc"/><text x="612" y="112" text-anchor="middle" fill="#e9d5ff" font-size="11">Harmony in Nature (Vyavastha)</text>

      <!-- Row 3 -->
      <rect x="16" y="128" width="144" height="40" fill="#111827" stroke="#475569"/><text x="88" y="152" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-weight="700">3. Desire (Ichha)</text>
      <rect x="160" y="128" width="165" height="40" fill="#2e2309" stroke="#fbbf24"/><text x="242" y="152" text-anchor="middle" fill="#fde68a" font-size="11.5" font-weight="700">Imaging (Chitran)</text>
      <rect x="325" y="128" width="175" height="40" fill="#331136" stroke="#c084fc"/><text x="412" y="152" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="700">Contemplation (Chintan)</text>
      <rect x="500" y="128" width="224" height="40" fill="#331136" stroke="#c084fc"/><text x="612" y="152" text-anchor="middle" fill="#e9d5ff" font-size="11">Participation &amp; Relationship</text>

      <!-- Rows 4-5 B2 -->
      <rect x="16" y="168" width="144" height="40" fill="#111827" stroke="#475569"/><text x="88" y="192" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-weight="700">4. Thought (Vichar)</text>
      <rect x="160" y="168" width="165" height="40" fill="#2e2309" stroke="#fbbf24"/><text x="242" y="192" text-anchor="middle" fill="#fde68a" font-size="11.5" font-weight="700">Analysing (Vishleshan)</text>
      <rect x="325" y="168" width="175" height="40" fill="#2e2309" stroke="#fbbf24"/><text x="412" y="192" text-anchor="middle" fill="#fde68a" font-size="11.5" font-weight="700">Comparing [B2]</text>
      <rect x="500" y="168" width="224" height="40" fill="#2e2309" stroke="#fbbf24"/><text x="612" y="192" text-anchor="middle" fill="#fde68a" font-size="10.5">Harmony &amp; Justice Guided</text>

      <rect x="16" y="208" width="144" height="40" fill="#111827" stroke="#475569"/><text x="88" y="232" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-weight="700">5. Expectation</text>
      <rect x="160" y="208" width="165" height="40" fill="#2e2309" stroke="#fbbf24"/><text x="242" y="232" text-anchor="middle" fill="#fde68a" font-size="11.5" font-weight="700">Selecting (Chayan)</text>
      <rect x="325" y="208" width="175" height="40" fill="#2e2309" stroke="#fbbf24"/><text x="412" y="232" text-anchor="middle" fill="#fde68a" font-size="11.5" font-weight="700">Tasting (Aswadan)</text>
      <rect x="500" y="208" width="224" height="40" fill="#2e2309" stroke="#fbbf24"/><text x="612" y="232" text-anchor="middle" fill="#fde68a" font-size="10.5">Goal &amp; Value Guided Sensation</text>

      <!-- Bottom expression -->
      <rect x="16" y="268" width="224" height="48" rx="6" fill="#0d2538" stroke="#38bdf8"/>
      <text x="128" y="288" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="700">Behaviour → Mutual Happiness</text>
      <text x="128" y="305" text-anchor="middle" fill="#cbd5e1" font-size="10.5">Undivided Society (Akhand Samaj)</text>

      <rect x="258" y="268" width="224" height="48" rx="6" fill="#0b2b20" stroke="#34d399"/>
      <text x="370" y="288" text-anchor="middle" fill="#34d399" font-size="11.5" font-weight="700">Work → Mutual Prosperity</text>
      <text x="370" y="305" text-anchor="middle" fill="#cbd5e1" font-size="10.5">Preservation of Rest of Nature</text>

      <rect x="500" y="268" width="224" height="48" rx="6" fill="#331136" stroke="#c084fc"/>
      <text x="612" y="288" text-anchor="middle" fill="#e9d5ff" font-size="11.5" font-weight="700">Participation → Human Goal</text>
      <text x="612" y="305" text-anchor="middle" fill="#cbd5e1" font-size="10.5">Universal Human Order</text>
    </svg>`
  },

  human_order_dynamics: {
    title: "8. Universal Human Order: Dynamics & Human Tradition Cycle",
    caption: "Human Education is the Entry Point driving Human Conduct → Human Constitution → Universal Human Order → sustaining Human Tradition across generations.",
    svg: `<svg class="cbt-svg" viewBox="0 0 680 340" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="hd-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#38bdf8"/></marker>
        <marker id="hd-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#fb7185"/></marker>
      </defs>
      <circle cx="310" cy="170" r="56" fill="#0d2538" stroke="#38bdf8" stroke-width="2.2"/>
      <text x="310" y="165" text-anchor="middle" fill="#38bdf8" font-size="14" font-weight="700">Human</text>
      <text x="310" y="185" text-anchor="middle" fill="#38bdf8" font-size="14" font-weight="700">Tradition</text>

      <circle cx="470" cy="170" r="46" fill="#0b2b20" stroke="#34d399" stroke-width="1.8"/>
      <text x="470" y="166" text-anchor="middle" fill="#34d399" font-size="12" font-weight="700">Human</text>
      <text x="470" y="182" text-anchor="middle" fill="#34d399" font-size="12" font-weight="700">Education</text>

      <circle cx="310" cy="52" r="44" fill="#2e2309" stroke="#fbbf24" stroke-width="1.8"/>
      <text x="310" y="48" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="700">Human</text>
      <text x="310" y="64" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="700">Conduct</text>

      <circle cx="150" cy="170" r="46" fill="#2e112e" stroke="#c084fc" stroke-width="1.8"/>
      <text x="150" y="166" text-anchor="middle" fill="#e9d5ff" font-size="12" font-weight="700">Human</text>
      <text x="150" y="182" text-anchor="middle" fill="#e9d5ff" font-size="12" font-weight="700">Constitution</text>

      <circle cx="310" cy="288" r="44" fill="#33180b" stroke="#fb923c" stroke-width="1.8"/>
      <text x="310" y="282" text-anchor="middle" fill="#fdba74" font-size="11" font-weight="700">Universal</text>
      <text x="310" y="298" text-anchor="middle" fill="#fdba74" font-size="11" font-weight="700">Human Order</text>

      <path d="M460,124 Q436,68 358,54" fill="none" stroke="#38bdf8" stroke-width="2.2" marker-end="url(#hd-a)"/>
      <path d="M264,54 Q186,68 162,122" fill="none" stroke="#38bdf8" stroke-width="2.2" marker-end="url(#hd-a)"/>
      <path d="M162,218 Q186,272 264,286" fill="none" stroke="#38bdf8" stroke-width="2.2" marker-end="url(#hd-a)"/>
      <path d="M356,286 Q436,272 460,218" fill="none" stroke="#38bdf8" stroke-width="2.2" marker-end="url(#hd-a)"/>

      <!-- Entry point -->
      <rect x="556" y="152" width="106" height="36" rx="6" fill="#3a121e" stroke="#fb7185" stroke-width="1.8"/>
      <text x="609" y="175" text-anchor="middle" fill="#fb7185" font-size="12.5" font-weight="700">Entry Point</text>
      <line x1="556" y1="170" x2="520" y2="170" stroke="#fb7185" stroke-width="2.4" marker-end="url(#hd-r)"/>
    </svg>`
  },

  goals_to_systems: {
    title: "9. Mapping the 4 Human Goals to the 5 Societal Dimensions",
    caption: "Every societal dimension fulfils specific Human Goals: Dim 1 → Goal 1; Dim 2 & 3 → Goals 2 & 4; Dim 4 → Goals 3 & 4; Dim 5 → Goals 2 & 3.",
    svg: `<svg class="cbt-svg" viewBox="0 0 740 310" xmlns="http://www.w3.org/2000/svg">
      <rect x="16" y="14" width="166" height="58" rx="7" fill="#2e2309" stroke="#fbbf24" stroke-width="1.6"/>
      <text x="99" y="34" text-anchor="middle" fill="#fbbf24" font-size="11.5" font-weight="700">1. Right Understanding</text>
      <text x="99" y="50" text-anchor="middle" fill="#e2e8f0" font-size="10.5">&amp; Right Feeling</text>
      <text x="99" y="64" text-anchor="middle" fill="#34d399" font-size="10">(Happiness in Individual)</text>

      <rect x="196" y="14" width="166" height="58" rx="7" fill="#2e2309" stroke="#fbbf24" stroke-width="1.6"/>
      <text x="279" y="36" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="700">2. Prosperity</text>
      <text x="279" y="58" text-anchor="middle" fill="#34d399" font-size="10.5">(In Every Family)</text>

      <rect x="376" y="14" width="166" height="58" rx="7" fill="#2e2309" stroke="#fbbf24" stroke-width="1.6"/>
      <text x="459" y="36" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="700">3. Fearlessness</text>
      <text x="459" y="58" text-anchor="middle" fill="#34d399" font-size="10.5">(Trust in Society)</text>

      <rect x="556" y="14" width="168" height="58" rx="7" fill="#2e2309" stroke="#fbbf24" stroke-width="1.6"/>
      <text x="640" y="36" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="700">4. Co-existence</text>
      <text x="640" y="58" text-anchor="middle" fill="#34d399" font-size="10.5">(In Nature / Existence)</text>

      <!-- 5 Dimensions -->
      <rect x="16" y="96" width="530" height="34" rx="6" fill="#0d2538" stroke="#38bdf8"/><text x="30" y="118" fill="#e2e8f0" font-size="12"><tspan fill="#38bdf8" font-weight="700">1. Education – Sanskar</tspan> · Right understanding + commitment/skills</text>
      <rect x="16" y="138" width="530" height="34" rx="6" fill="#0b2b20" stroke="#34d399"/><text x="30" y="160" fill="#e2e8f0" font-size="12"><tspan fill="#34d399" font-weight="700">2. Health – Self-regulation</tspan> · Sanyam in Self &amp; Swasthya in Body</text>
      <rect x="16" y="180" width="530" height="34" rx="6" fill="#2e2309" stroke="#fbbf24"/><text x="30" y="202" fill="#e2e8f0" font-size="12"><tspan fill="#fbbf24" font-weight="700">3. Production – Work</tspan> · Cyclic (Avartansheel) eco &amp; people-friendly</text>
      <rect x="16" y="222" width="530" height="34" rx="6" fill="#2e112e" stroke="#c084fc"/><text x="30" y="244" fill="#e2e8f0" font-size="12"><tspan fill="#e9d5ff" font-weight="700">4. Justice – Preservation</tspan> · Undivided Society &amp; Mutual Enrichment</text>
      <rect x="16" y="264" width="530" height="34" rx="6" fill="#33180b" stroke="#fb923c"/><text x="30" y="286" fill="#e2e8f0" font-size="12"><tspan fill="#fdba74" font-weight="700">5. Exchange – Storage</tspan> · Mutual fulfilment (not profit/hoarding)</text>

      <!-- Goal badges -->
      <text x="640" y="92" text-anchor="middle" fill="#f472b6" font-size="11.5" font-weight="700">Fulfils Goals:</text>
      <circle cx="614" cy="113" r="13" fill="#3a122e" stroke="#f472b6" stroke-width="1.5"/><text x="614" y="117" text-anchor="middle" fill="#f472b6" font-size="12" font-weight="700">1</text>

      <circle cx="614" cy="155" r="13" fill="#3a122e" stroke="#f472b6" stroke-width="1.5"/><text x="614" y="159" text-anchor="middle" fill="#f472b6" font-size="12" font-weight="700">2</text>
      <circle cx="660" cy="155" r="13" fill="#3a122e" stroke="#f472b6" stroke-width="1.5"/><text x="660" y="159" text-anchor="middle" fill="#f472b6" font-size="12" font-weight="700">4</text>

      <circle cx="614" cy="197" r="13" fill="#3a122e" stroke="#f472b6" stroke-width="1.5"/><text x="614" y="201" text-anchor="middle" fill="#f472b6" font-size="12" font-weight="700">2</text>
      <circle cx="660" cy="197" r="13" fill="#3a122e" stroke="#f472b6" stroke-width="1.5"/><text x="660" y="201" text-anchor="middle" fill="#f472b6" font-size="12" font-weight="700">4</text>

      <circle cx="614" cy="239" r="13" fill="#3a122e" stroke="#f472b6" stroke-width="1.5"/><text x="614" y="243" text-anchor="middle" fill="#f472b6" font-size="12" font-weight="700">3</text>
      <circle cx="660" cy="239" r="13" fill="#3a122e" stroke="#f472b6" stroke-width="1.5"/><text x="660" y="243" text-anchor="middle" fill="#f472b6" font-size="12" font-weight="700">4</text>

      <circle cx="614" cy="281" r="13" fill="#3a122e" stroke="#f472b6" stroke-width="1.5"/><text x="614" y="285" text-anchor="middle" fill="#f472b6" font-size="12" font-weight="700">2</text>
      <circle cx="660" cy="281" r="13" fill="#3a122e" stroke="#f472b6" stroke-width="1.5"/><text x="660" y="285" text-anchor="middle" fill="#f472b6" font-size="12" font-weight="700">3</text>
    </svg>`
  },

  child_dev_vs_domination: {
    title: "10. Child's Natural Effort to Know: Conducive Guidance vs. Domination",
    caption: "Relationship + Guidance channels self-exploration into Self-Discipline (10+ yrs) and Knowing; Domination escalates into Arbitrariness → Opposition → Revolt → Struggle → War.",
    svg: `<svg class="cbt-svg" viewBox="0 0 740 315" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="cd-c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#38bdf8"/></marker>
        <marker id="cd-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#34d399"/></marker>
        <marker id="cd-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#fb7185"/></marker>
      </defs>
      <rect x="278" y="10" width="184" height="28" rx="6" fill="#0d2538" stroke="#38bdf8"/><text x="370" y="28" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-weight="700">Imitate (0–3 yrs)</text>
      <rect x="278" y="48" width="184" height="28" rx="6" fill="#0d2538" stroke="#38bdf8"/><text x="370" y="66" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-weight="700">Follow (3–6 yrs)</text>
      <rect x="260" y="86" width="220" height="28" rx="6" fill="#0d2538" stroke="#38bdf8"/><text x="370" y="104" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-weight="700">Obedience / Discipline (5–9)</text>

      <polygon points="370,128 446,162 370,196 294,162" fill="#0d2538" stroke="#38bdf8" stroke-width="1.8"/>
      <text x="370" y="159" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="700">Self-</text>
      <text x="370" y="173" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="700">Exploration</text>

      <line x1="370" y1="38" x2="370" y2="46" stroke="#38bdf8" stroke-width="1.5" marker-end="url(#cd-c)"/>
      <line x1="370" y1="76" x2="370" y2="84" stroke="#38bdf8" stroke-width="1.5" marker-end="url(#cd-c)"/>
      <line x1="370" y1="114" x2="370" y2="126" stroke="#38bdf8" stroke-width="1.5" marker-end="url(#cd-c)"/>

      <!-- Left: Right -->
      <line x1="294" y1="162" x2="246" y2="162" stroke="#34d399" stroke-width="1.8" marker-end="url(#cd-g)"/>
      <text x="272" y="154" text-anchor="middle" fill="#34d399" font-size="11" font-weight="700">Right</text>

      <rect x="22" y="138" width="220" height="46" rx="7" fill="#0b2b20" stroke="#34d399" stroke-width="1.5"/>
      <text x="132" y="158" text-anchor="middle" fill="#34d399" font-size="11.5" font-weight="700">Relationship + Guidance</text>
      <text x="132" y="174" text-anchor="middle" fill="#cbd5e1" font-size="10.5">Conducive Environment</text>

      <rect x="22" y="200" width="220" height="42" rx="7" fill="#0b2b20" stroke="#34d399"/>
      <text x="132" y="218" text-anchor="middle" fill="#34d399" font-size="11.5" font-weight="700">Self-Discipline (10+ yrs)</text>
      <text x="132" y="233" text-anchor="middle" fill="#cbd5e1" font-size="10.5">Self-Confidence · Autonomous</text>

      <rect x="22" y="256" width="220" height="44" rx="7" fill="#0b2b20" stroke="#34d399" stroke-width="1.6"/>
      <text x="132" y="274" text-anchor="middle" fill="#34d399" font-size="11.5" font-weight="700">Next Gen More Developed</text>
      <text x="132" y="290" text-anchor="middle" fill="#cbd5e1" font-size="10">Assuming → Knowing (Harmony)</text>

      <line x1="132" y1="184" x2="132" y2="198" stroke="#34d399" stroke-width="1.6" marker-end="url(#cd-g)"/>
      <line x1="132" y1="242" x2="132" y2="254" stroke="#34d399" stroke-width="1.6" marker-end="url(#cd-g)"/>

      <!-- Right: Wrong -->
      <line x1="446" y1="162" x2="494" y2="162" stroke="#fb7185" stroke-width="1.8" marker-end="url(#cd-r)"/>
      <text x="468" y="154" text-anchor="middle" fill="#fb7185" font-size="11" font-weight="700">Wrong</text>

      <rect x="498" y="138" width="220" height="46" rx="7" fill="#3a121e" stroke="#fb7185" stroke-width="1.5"/>
      <text x="608" y="158" text-anchor="middle" fill="#fb7185" font-size="11.5" font-weight="700">Domination (Shasan)</text>
      <text x="608" y="174" text-anchor="middle" fill="#cbd5e1" font-size="10.5">Lack of Conducive Environment</text>

      <rect x="498" y="200" width="220" height="42" rx="7" fill="#3a121e" stroke="#fb7185"/>
      <text x="608" y="217" text-anchor="middle" fill="#fb7185" font-size="11" font-weight="700">Arbitrariness → Opposition (8–12)</text>
      <text x="608" y="233" text-anchor="middle" fill="#cbd5e1" font-size="10.5">→ Revolt → Struggle (13–30) → War</text>

      <rect x="498" y="256" width="220" height="44" rx="7" fill="#3a121e" stroke="#fb7185" stroke-width="1.6"/>
      <text x="608" y="274" text-anchor="middle" fill="#fb7185" font-size="11.5" font-weight="700">Next Gen Less Developed</text>
      <text x="608" y="290" text-anchor="middle" fill="#cbd5e1" font-size="10">Contradiction, Conflict &amp; Struggle</text>

      <line x1="608" y1="184" x2="608" y2="198" stroke="#fb7185" stroke-width="1.6" marker-end="url(#cd-r)"/>
      <line x1="608" y1="242" x2="608" y2="254" stroke="#fb7185" stroke-width="1.6" marker-end="url(#cd-r)"/>
    </svg>`
  }
};

window.HS401_CHEATSHEET = [
  { group: "Ethics & Accord", name: "Washington Accord (1989)", eq: "Signed 1989 by 6 founders (Aus, Can, Ire, NZ, UK, US); 15 full + 5 provisional; India = June 2014 (NBA); Outcome-Based Accreditation; 12 Graduate Attributes." },
  { group: "Ethics & Accord", name: "12 Graduate Attributes", eq: "1.Academic Ed · 2.Engg Sciences · 3.Design · 4.Investigation · 5.Modern Tools (+limitations) · 6.Teamwork · 7.Communication · 8.Society · 9.Ethics · 10.Sustainability · 11.Project Mgmt/Finance · 12.Lifelong Learning." },
  { group: "Ethics & Accord", name: "Values vs. Skills Priority", eq: "Values (What to do / Direction) + Skills (How to do / Method) = Complementary. Priority: Values FIRST, then Skills." },
  { group: "Ethics & Accord", name: "4 Guidelines of Value Education", eq: "Universal (broader than secular: positive assertion) · Rational (logical, no blind belief) · Verifiable (Natural Acceptance + Experiential Validation) · Leading to Harmony (4 dimensions × 4 levels)." },
  { group: "Ethics & Accord", name: "Human vs. Animal Consciousness", eq: "Human (1→2→3): Right Understanding → Relationship → Physical Facility ⇒ Mutual Happiness + Mutual Prosperity. Animal (PF only) ⇒ Unhappiness + Deprivation." },
  { group: "Ethics & Accord", name: "3 States & Sensation Cycle", eq: "SVDD (no PF, deprived) · SSDD (has PF, deprived) · SSSS (has PF, happy, prosperous = Goal). Sensation trap: Tasty-Nec → Tasty-Unnec → Tasteless-Unnec → Intolerable." },
  { group: "Family & Values", name: "Happiness vs. Harmony", eq: "Happiness = emotional feeling (changes quickly); Harmony = stable balance & right relationship. In UHV, continuous happiness = living in harmony at all 4 levels." },
  { group: "Family & Values", name: "4 Aspects of Relationship", eq: "1. Exists between Self (I₁) & Self (I₂) · 2. Feelings in I₁ for I₂ · 3. 9 Definite Feelings · 4. Fulfilment & right evaluation ⇒ Mutual Happiness." },
  { group: "Family & Values", name: "9 Definite Relationship Feelings", eq: "1.Trust (Vishwas — Foundation) · 2.Respect (Samman) · 3.Affection (Sneha) · 4.Care (Mamta) · 5.Guidance (Vatsalya) · 6.Reverence (Shraddha) · 7.Glory (Gaurav) · 8.Gratitude (Kritagyata) · 9.Love (Prem — Complete). NOT Slide 8 emotions!" },
  { group: "Family & Values", name: "Empty Bowls & Way Forward", eq: "Crisis: Everyone begs respect from others with empty bowls. Way Forward: Understand feeling → Have within (my happiness) → Express (other's happiness) → Right evaluation." },
  { group: "Nature (4 Orders)", name: "4 Orders Classification", eq: "Physical (Form-Deform | Existence | Constitution) · Bio (+Respiration | +Growth | Seed) · Animal (Select-Taste in I | Will to live | Breed) · Human (Image/Analyse/Select + B1 | Will to live w/ cont. happiness | Education–Sanskar)." },
  { group: "Nature (4 Orders)", name: "Self (I) Indicator & Pyramid", eq: "Presence of Self (I) = Activity of Assuming. Physical/Bio (R,F); Animal (A,R,F); Human (K*,A,R,F). Abundance Pyramid: Physical ≫ Bio ≫ Animal ≫ Human." },
  { group: "Nature (4 Orders)", name: "Human Swabhav vs. Tendency", eq: "Animal Cons: Wretchedness (Deenta), Cunningness (Heenta), Cruelty (Kroorta). Human Cons: Perseverance (Dheerata), Bravery (Veerata), Generosity (Udarata)." },
  { group: "Nature (4 Orders)", name: "Depletion & Pollution", eq: "Depletion: used faster than nature regenerates. Pollution: doesn't return to nature's cycle OR produced faster than it can return." },
  { group: "Existence", name: "Core Equation & Submergence", eq: "Existence = Exist + Essence = Co-existence = Units submerged in Space. Submergence ⇒ Energised, Self-organised, Recognises & Fulfils relationship." },
  { group: "Existence", name: "Units vs. Space & Material vs. Self", eq: "Units: Limited, Active. Space: Unlimited, No activity, Ever-present. Material (Jad): Temporary, Cyclic (No development). Consciousness: Continuous, Linear in Humans (Activity Completeness → Conduct Completeness)." },
  { group: "Existence", name: "B1/B2 5-Power Self Matrix", eq: "B1 (Awakened): Authentication/Realization, Determination/Understanding, Contemplation. B2 (Imagination): Desire/Imaging, Thought/Analysing-Comparing, Expectation/Selecting-Tasting. Deluded = Preconditioning + Sensation." },
  { group: "Existence", name: "Human Program & Order Dynamics", eq: "Understand → Knowledge + Resolution. Live → Undivided Society + Universal Human Order. Entry Point = Human Education → Conduct → Constitution → Order → Human Tradition." },
  { group: "Society & Order", name: "4 Human Goals ↔ 5 Dimensions", eq: "Goals: 1.RU & Feeling (Individual), 2.Prosperity (Family), 3.Fearlessness/Trust (Society), 4.Co-existence (Nature). Map: Ed–Sanskar(1), Health–Sanyam(2,4), Prod–Work(2,4), Justice–Preservation(3,4), Exchange–Storage(2,3)." },
  { group: "Society & Order", name: "Health (Swasthya) & Sanyam", eq: "Sanyam (responsibility in I) → Swasthya (body in order). 4 Steps: 1.Intake & Routine, 2.Labour & Exercise, 3.Postures & Breathing, 4.Medicine & Treatment." },
  { group: "Society & Order", name: "Production & Localisation", eq: "Priority: 1.Primary → 2.Secondary → 3.Tertiary → 4.Services. Avartansheel = cyclic + mutually enriching. Localise (Swadeshi) Body needs; Globalise Self understanding. India: 2.73 acres/10 persons (>2 needed); 4 trees/lifetime." },
  { group: "Society & Order", name: "Shasan vs. Vyavastha & Economics", eq: "Shasan (Domination, ~1:1L Prayer, human=resource) vs Vyavastha (Self-org, ~1:10 Dialog, body=resource of I). Give–Give Economics (Relationship) = Developmental Economics. Root order: Psychological → Social → Political." }
];
