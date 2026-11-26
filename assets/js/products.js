/* STILLWOOD catalogue data.
   Each product carries its own annotated "object study" drawing. */

(function () {
  'use strict';

  const svg = (label, body) =>
    `<svg class="object-drawing" viewBox="0 0 280 220" fill="none" stroke="currentColor" ` +
    `stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${label}">` +
    body + `</svg>`;

  window.STILLWOOD_PRODUCTS = [
    {
      id: 'harlow',
      name: 'Harlow lounge chair',
      category: 'Seating',
      materials: 'Oak / Belgian linen',
      dimensions: 'W 72 · D 78 · H 82 cm',
      price: 890,
      blurb: 'The chair that started the workshop. Low, generous and quietly architectural.',
      svg: svg('Line drawing of the Harlow lounge chair', `
        <path d="M86 48 Q140 28 194 48 L189 108 Q140 124 91 108 Z"/>
        <path d="M112 36 L111 114 M140 32 L140 118 M168 36 L169 114"/>
        <path d="M66 116 Q140 102 214 116 L206 142 Q140 156 74 142 Z"/>
        <path d="M80 144 L66 196 M200 144 L214 196"/>
        <path d="M70 174 Q140 190 210 174"/>
        <path class="dim" d="M242 46 L242 196 M235 46 L249 46 M235 196 L249 196"/>
      `)
    },
    {
      id: 'morrow',
      name: 'Morrow sofa',
      category: 'Seating',
      materials: 'Walnut / Wool mix',
      dimensions: 'W 208 · D 88 · H 76 cm',
      price: 1840,
      blurb: 'A sofa built like a table. Solid frame, replaceable cushions, no compromise.',
      svg: svg('Line drawing of the Morrow sofa', `
        <path d="M36 72 Q140 52 244 72 L238 120 Q140 136 42 120 Z"/>
        <path d="M28 110 Q140 96 252 110 L246 148 Q140 164 34 148 Z"/>
        <path d="M36 72 Q22 104 34 148 M244 72 Q258 104 246 148"/>
        <path d="M140 102 L140 142"/>
        <path d="M48 150 L42 194 M232 150 L238 194"/>
        <path class="dim" d="M267 110 L267 148 M260 110 L274 110 M260 148 L274 148"/>
      `)
    },
    {
      id: 'plank',
      name: 'Plank dining table',
      category: 'Tables',
      materials: 'Solid oak / Brass',
      dimensions: 'W 220 · D 90 · H 74 cm',
      price: 1250,
      blurb: 'Two boards, four legs, and enough room for the whole table to argue.',
      svg: svg('Line drawing of the Plank dining table', `
        <path d="M28 76 L252 76 L244 96 L36 96 Z"/>
        <path d="M52 96 L44 190 M228 96 L236 190"/>
        <path d="M44 158 Q140 174 236 158"/>
        <path d="M40 84 H240 M40 89 H240" stroke-width="1.2" opacity="0.45"/>
        <path class="dim" d="M266 76 L266 190 M259 76 L273 76 M259 190 L273 190"/>
      `)
    },
    {
      id: 'orbit',
      name: 'Orbit coffee table',
      category: 'Tables',
      materials: 'Walnut / Oiled',
      dimensions: 'Ø 90 · H 42 cm',
      price: 620,
      blurb: 'A round top on three splayed legs. Nothing to catch your shins.',
      svg: svg('Line drawing of the Orbit coffee table', `
        <ellipse cx="140" cy="92" rx="104" ry="24"/>
        <path d="M50 100 L40 186 M140 116 L140 192 M230 100 L240 186"/>
        <path d="M40 162 Q140 188 240 162"/>
        <path class="dim" d="M262 68 L262 116 M255 68 L269 68 M255 116 L269 116"/>
      `)
    },
    {
      id: 'arc',
      name: 'Arc floor lamp',
      category: 'Lighting',
      materials: 'Brass / Linen shade',
      dimensions: 'Ø 46 · H 168 cm',
      price: 340,
      blurb: 'A warm pool of light with a shade you can replace in under a minute.',
      svg: svg('Line drawing of the Arc floor lamp', `
        <path d="M102 28 H178 L202 92 H78 Z"/>
        <path d="M118 28 Q140 12 162 28" stroke-width="1.4" opacity="0.5"/>
        <path d="M140 92 L140 186"/>
        <path d="M102 190 Q140 178 178 190"/>
        <path d="M126 186 H154"/>
        <path class="dim" d="M224 28 L224 190 M217 28 L231 28 M217 190 L231 190"/>
      `)
    },
    {
      id: 'halo',
      name: 'Halo pendant',
      category: 'Lighting',
      materials: 'Brass / Opal glass',
      dimensions: 'Ø 38 · H 32 cm',
      price: 290,
      blurb: 'A soft dome that throws light down where you need it and nowhere else.',
      svg: svg('Line drawing of the Halo pendant light', `
        <path d="M140 12 L140 46"/>
        <path d="M84 116 Q140 52 196 116 Z"/>
        <path d="M132 116 L132 132 M148 116 L148 132"/>
        <path d="M122 132 H158"/>
        <path class="dim" d="M216 52 L216 116 M209 52 L223 52 M209 116 L223 116"/>
      `)
    },
    {
      id: 'ledger',
      name: 'Ledger sideboard',
      category: 'Storage',
      materials: 'Oak / Walnut handles',
      dimensions: 'W 180 · D 45 · H 78 cm',
      price: 1480,
      blurb: 'Deep drawers, soft-close runners and a top that will outlast the handles.',
      svg: svg('Line drawing of the Ledger sideboard', `
        <path d="M36 66 L244 66 L236 172 L44 172 Z"/>
        <path d="M140 66 L140 172"/>
        <circle cx="127" cy="118" r="3"/><circle cx="153" cy="118" r="3"/>
        <path d="M52 172 L46 198 M228 172 L234 198"/>
        <path class="dim" d="M266 66 L266 172 M259 66 L273 66 M259 172 L273 172"/>
      `)
    },
    {
      id: 'trio',
      name: 'Trio stool',
      category: 'Seating',
      materials: 'Ash / Hand oiled',
      dimensions: 'Ø 34 · H 46 cm',
      price: 260,
      blurb: 'Three legs never wobble. Tuck it away or leave it out.',
      svg: svg('Line drawing of the Trio stool', `
        <ellipse cx="140" cy="70" rx="62" ry="17"/>
        <path d="M92 80 L74 190 M140 87 L140 194 M188 80 L206 190"/>
        <path d="M74 150 Q140 172 206 150"/>
        <path class="dim" d="M222 70 L222 194 M215 70 L229 70 M215 194 L229 194"/>
      `)
    }
  ];
})();
