// IT³ mirror-crystal dataset for the 172-state periodic table (Z = 1..172).
// Source model: FLOOR_CAP / SIGMA / facingMap / blockOf from the IT³
// Topological Periodic Matrix (Logvinovich & Perez, MIT). Shared by the
// shader plates in it3.html and the node check in node-tests/it3-check.mjs.
(function (root) {
  'use strict';

  const FLOOR_CAP = [2, 8, 8, 18, 18, 32, 32, 18, 18, 8, 8, 2];
  const SIGMA = [2, 10, 18, 36, 54, 86, 118, 136, 154, 162, 170, 172];

  const KNOWN = [
    ['H', 'Hydrogen'], ['He', 'Helium'], ['Li', 'Lithium'], ['Be', 'Beryllium'],
    ['B', 'Boron'], ['C', 'Carbon'], ['N', 'Nitrogen'], ['O', 'Oxygen'],
    ['F', 'Fluorine'], ['Ne', 'Neon'], ['Na', 'Sodium'], ['Mg', 'Magnesium'],
    ['Al', 'Aluminium'], ['Si', 'Silicon'], ['P', 'Phosphorus'], ['S', 'Sulfur'],
    ['Cl', 'Chlorine'], ['Ar', 'Argon'], ['K', 'Potassium'], ['Ca', 'Calcium'],
    ['Sc', 'Scandium'], ['Ti', 'Titanium'], ['V', 'Vanadium'], ['Cr', 'Chromium'],
    ['Mn', 'Manganese'], ['Fe', 'Iron'], ['Co', 'Cobalt'], ['Ni', 'Nickel'],
    ['Cu', 'Copper'], ['Zn', 'Zinc'], ['Ga', 'Gallium'], ['Ge', 'Germanium'],
    ['As', 'Arsenic'], ['Se', 'Selenium'], ['Br', 'Bromine'], ['Kr', 'Krypton'],
    ['Rb', 'Rubidium'], ['Sr', 'Strontium'], ['Y', 'Yttrium'], ['Zr', 'Zirconium'],
    ['Nb', 'Niobium'], ['Mo', 'Molybdenum'], ['Tc', 'Technetium'], ['Ru', 'Ruthenium'],
    ['Rh', 'Rhodium'], ['Pd', 'Palladium'], ['Ag', 'Silver'], ['Cd', 'Cadmium'],
    ['In', 'Indium'], ['Sn', 'Tin'], ['Sb', 'Antimony'], ['Te', 'Tellurium'],
    ['I', 'Iodine'], ['Xe', 'Xenon'], ['Cs', 'Caesium'], ['Ba', 'Barium'],
    ['La', 'Lanthanum'], ['Ce', 'Cerium'], ['Pr', 'Praseodymium'], ['Nd', 'Neodymium'],
    ['Pm', 'Promethium'], ['Sm', 'Samarium'], ['Eu', 'Europium'], ['Gd', 'Gadolinium'],
    ['Tb', 'Terbium'], ['Dy', 'Dysprosium'], ['Ho', 'Holmium'], ['Er', 'Erbium'],
    ['Tm', 'Thulium'], ['Yb', 'Ytterbium'], ['Lu', 'Lutetium'], ['Hf', 'Hafnium'],
    ['Ta', 'Tantalum'], ['W', 'Tungsten'], ['Re', 'Rhenium'], ['Os', 'Osmium'],
    ['Ir', 'Iridium'], ['Pt', 'Platinum'], ['Au', 'Gold'], ['Hg', 'Mercury'],
    ['Tl', 'Thallium'], ['Pb', 'Lead'], ['Bi', 'Bismuth'], ['Po', 'Polonium'],
    ['At', 'Astatine'], ['Rn', 'Radon'], ['Fr', 'Francium'], ['Ra', 'Radium'],
    ['Ac', 'Actinium'], ['Th', 'Thorium'], ['Pa', 'Protactinium'], ['U', 'Uranium'],
    ['Np', 'Neptunium'], ['Pu', 'Plutonium'], ['Am', 'Americium'], ['Cm', 'Curium'],
    ['Bk', 'Berkelium'], ['Cf', 'Californium'], ['Es', 'Einsteinium'], ['Fm', 'Fermium'],
    ['Md', 'Mendelevium'], ['No', 'Nobelium'], ['Lr', 'Lawrencium'], ['Rf', 'Rutherfordium'],
    ['Db', 'Dubnium'], ['Sg', 'Seaborgium'], ['Bh', 'Bohrium'], ['Hs', 'Hassium'],
    ['Mt', 'Meitnerium'], ['Ds', 'Darmstadtium'], ['Rg', 'Roentgenium'], ['Cn', 'Copernicium'],
    ['Nh', 'Nihonium'], ['Fl', 'Flerovium'], ['Mc', 'Moscovium'], ['Lv', 'Livermorium'],
    ['Ts', 'Tennessine'], ['Og', 'Oganesson'],
  ];

  const IUPAC_ROOTS = ['nil', 'un', 'bi', 'tri', 'quad', 'pent', 'hex', 'sept', 'oct', 'enn'];
  const IUPAC_SYMS = ['n', 'u', 'b', 't', 'q', 'p', 'h', 's', 'o', 'e'];
  function iupacSys(z) {
    const d = String(z).split('').map(Number);
    const sym = d.map((x, i) => (i === 0 ? IUPAC_SYMS[x].toUpperCase() : IUPAC_SYMS[x])).join('');
    let nm = (d.map(x => IUPAC_ROOTS[x]).join('') + 'ium').replace(/ii/g, 'i').replace(/nnn/g, 'nn');
    nm = nm[0].toUpperCase() + nm.slice(1);
    return [sym, nm];
  }

  function popcount(x) {
    let c = 0, v = x >>> 0;
    while (v) { v &= (v - 1); c++; }
    return c;
  }
  function floorOf(z) {
    for (let n = 0; n < 12; n++) if (z <= SIGMA[n]) return n;
    return 11;
  }
  // Twin map: inside the mirrored floor pair n <-> 11 - n.
  function facingMap(z) {
    const n = floorOf(z), p = n > 0 ? SIGMA[n - 1] : 0;
    return z + 172 - SIGMA[n] - p;
  }
  function blockOf(n, mu) {
    const cap = FLOOR_CAP[n];
    if (cap === 2) return 's';
    if (cap === 8) return mu <= 2 ? 's' : 'p';
    if (cap === 18) return mu <= 2 ? 's' : (mu <= 12 ? 'd' : 'p');
    return mu <= 2 ? 's' : (mu <= 16 ? 'f' : (mu <= 26 ? 'd' : 'p'));
  }
  // 2-adic friction: TFI(Z) = wt(Z xor (Z - 2)), one alpha step Z -> Z - 2.
  function tfiOf(z) {
    if (z < 3) return null;
    return popcount(z ^ (z - 2));
  }

  const LANDMARKS = {
    1: 'Scalar defect 1₂ — the topological core S₀.',
    2: 'Spinor doublet 10₂ — first closure and parity bit.',
    43: 'Technetium — first Heegner prime outside the Monster (Ogg).',
    56: 'Barium — mirror twin of Ra (88).',
    70: 'Ytterbium — mirror twin of No (102).',
    79: 'Gold — mirror twin of Rg (111).',
    81: 'Thallium — mirror twin of Nh (113).',
    82: 'Lead — the even α-rail attractor.',
    85: 'Astatine — 0x55, rarest natural element; odd rail 87 → 85 tunnels.',
    86: 'Radon — 0x56, classical closure Ind(PuP) = 86.',
    87: 'Francium — 0x57, odd equator diode tunnel (87 → 85, TFI = 1).',
    88: 'Radium — 0x58, even equator diode wall (88 → 86, TFI = 3).',
    98: 'Californium — pure f-block α step, ATFI = 0.',
    104: 'Rutherfordium — secondary fission wall (104 → 102, TFI = 3).',
    112: 'Copernicium — closed 6d¹⁰ shell, SF bottleneck (112 → 110, TFI = 4).',
    114: 'Flerovium — stability-belt anchor with clean zero pockets.',
    118: 'Oganesson — 0x76, mirror twin of Rn (86).',
    120: 'Unbinilium — rim breach 120 → 118 (TFI = 3).',
    126: 'Z = 126 — six 1-bits in a row, saturation trap.',
    137: 'Z = 137 — fine-structure register, 240 − 103.',
    172: 'Z = 172 — 0xAC = 43 << 2, the absolute geometric end.',
  };

  const ELEMENTS = [];
  for (let z = 1; z <= 172; z++) {
    const n = floorOf(z), prev = n > 0 ? SIGMA[n - 1] : 0, mu = z - prev;
    const known = z <= 118;
    const pair = known ? KNOWN[z - 1] : iupacSys(z);
    const twinZ = facingMap(z);
    ELEMENTS.push({
      z, s: pair[0], n: pair[1], known,
      floor: n, mu, cap: FLOOR_CAP[n], blk: blockOf(n, mu),
      hemi: n <= 5 ? 'Classical' : 'Relativistic',
      twinZ, twinS: twinZ <= 118 ? KNOWN[twinZ - 1][0] : iupacSys(twinZ)[0],
      bin8: z.toString(2).padStart(8, '0'),
      hex: '0x' + z.toString(16).toUpperCase().padStart(2, '0'),
      parity: z % 2 === 0 ? 'even' : 'odd',
      tfi: tfiOf(z),
      tfiXor: z >= 3 ? (z ^ (z - 2)).toString(2).padStart(8, '0') : null,
      cell: Math.floor((z - 1) / 4),
      sub: (z - 1) % 4,
      note: LANDMARKS[z] || '',
    });
  }
  const BY_Z = Object.fromEntries(ELEMENTS.map(e => [e.z, e]));

  // Decay rails: one alpha step Z -> Z - 2 per entry.
  function railEvent(z) {
    const t = tfiOf(z);
    if (z === 172) return 'ceiling edge 0xAC';
    if (z === 120) return 'rim breach';
    if (z === 118) return 'p-block slide';
    if (z === 112) return 'SF bottleneck · closed 6d¹⁰';
    if (z === 110) return 'past the bottleneck';
    if (z === 104) return 'secondary fission wall';
    if (z === 88) return 'even diode wall';
    if (z === 87) return 'odd diode tunnel';
    if (z === 54 || z === 86) return 'noble closure';
    if (z === 98) return 'f-cavity · ATFI 0';
    if (t >= 5) return 'deep borrow wave · TFI 5';
    if (t === 4) return 'borrow wave · TFI 4';
    if (t === 3) return 'borrow cascade · TFI 3';
    if (t === 2) return 'overtonal step · TFI 2';
    if (t === 1) return 'clean slide · TFI 1';
    return 'smooth slide · TFI 0';
  }
  const ALL_STEPS = [];
  for (let z = 172; z >= 4; z--) {
    ALL_STEPS.push({ from: z, to: z - 2, tfi: tfiOf(z), parity: z % 2 === 0 ? 'even' : 'odd' });
  }
  // Every step of one parity from `a` down to the attractor `b` (last step b + 2 -> b).
  function railRange(a, b, parity) {
    return ALL_STEPS.filter(s => s.parity === parity && s.from <= a && s.to >= b);
  }
  const RAILS = {
    all: ALL_STEPS,
    even: railRange(172, 82, 'even'),
    odd: railRange(171, 83, 'odd'),
    primaryEven: railRange(120, 82, 'even'),
    primaryOdd: railRange(119, 81, 'odd'),
  };

  // Field / closure constants (exact integers).
  const FIELD_DISCRIMINANT = [8, 12, 5, 24, 40, 60, 120].reduce((a, b) => a * b, 1); // 3317760000
  const MINKOWSKI_COVOLUME = Math.sqrt(FIELD_DISCRIMINANT);                             // 57600 = 240^2
  const ROM_MASK = 0xE100;                                                              // 1110 0001 0000 0000
  const ACTIVE_BITS = [15, 14, 13, 8];                                                  // s + p valence bits

  const PLATES = [
    {
      id: 'mirror', roman: 'I', label: 'Mirror',
      title: 'Mirror Crystal',
      sub: '12 floors folded into a bicone across the 86 | 87 equator',
      facts: [
        ['sequence', '2 · 8 · 8 · 18 · 18 · 32 | 32 · 18 · 18 · 8 · 8 · 2'],
        ['sum', '86 + 86 = 172'],
        ['twin law', 'n ↔ 11 − n, twin inside the mirrored floor'],
        ['packing', '172 = 43 × 4 · 43 FCC cells'],
      ],
    },
    {
      id: 'fcc', roman: 'II', label: '43-FCC',
      title: '43 Unit Cells',
      sub: '172 states packed as 4 nodes per face-centred cubic cell',
      facts: [
        ['cells', '43 complete FCC cells · zero vacancies'],
        ['nodes', '43 × 4 = 172'],
        ['packing', 'Kepler constant π / √18 ≈ 0.74048'],
        ['colours', 'four sublattices of the FCC basis'],
      ],
    },
    {
      id: 'rails', roman: 'III', label: 'Rails',
      title: 'Decay Rails',
      sub: 'α step Z → Z − 2 with binary friction TFI = wt(Z ⊕ (Z − 2))',
      facts: [
        ['rule', 'TFI 0 smooth · 1 tunnel · 2 overtonal · 3 wall · 4 bottleneck · 5 deep borrow'],
        ['112 → 110', 'TFI 4 · closed 6d¹⁰ shell · SF bottleneck'],
        ['104 → 102', 'TFI 3 · secondary fission wall'],
        ['88 → 86', 'TFI 3 · even diode wall (Odd 87 → 85 TFI 1 tunnel)'],
      ],
    },
    {
      id: 'rom', roman: 'IV', label: '0xE100',
      title: 'Vacuum ROM & Wall',
      sub: 'Minkowski covolume 57,600 = 0xE100 = 240² · Kummer wall at 173',
      facts: [
        ['Δ_K', '2¹⁶ · 3⁴ · 5⁴ = 3,317,760,000'],
        ['√Δ_K', '57,600 = 240² = 0xE100'],
        ['mask', '1110 0001 0000 0000₂ · 4 valence + 12 dormant bits'],
        ['wall', '172 = 0xAC → 173 = 0xAD · nibble D = 13 · √13 ∉ K'],
      ],
    },
    {
      id: 'flow', roman: 'V', label: 'T(103,3)',
      title: 'Spectral Flow',
      sub: 'S⁴ × T³ vacuum knot T(103, 3) with equator flow Ind(PuP) = 86',
      facts: [
        ['manifold', 'S⁴ × T³ · Â = 1 identically'],
        ['index', 'Ind(PuP) = 86 = 86 classical states'],
        ['knot', 'T(103, 3) · 103 = 240 − 137'],
        ['kepler', '43 cells close at π / √18'],
      ],
    },
  ];

  const DATA = {
    FLOOR_CAP, SIGMA, ELEMENTS, BY_Z, RAILS, PLATES,
    FIELD_DISCRIMINANT, MINKOWSKI_COVOLUME, ROM_MASK, ACTIVE_BITS,
    facingMap, tfiOf, railEvent,
  };

  root.IT3_DATA = DATA;
  if (typeof module !== 'undefined' && module.exports) module.exports = DATA;
})(typeof window !== 'undefined' ? window : globalThis);
