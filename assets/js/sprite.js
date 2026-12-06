/* Zuikutis – SVG iliustracijos ir piktogramos (įterpiamos į puslapį). */
(function () {
  var INK = '#2b2a3a';

  function rays(cx, cy, r1, r2, count, width, fill) {
    var s = '';
    for (var i = 0; i < count; i++) {
      var a = (360 / count) * i;
      s += '<rect x="' + (cx - width / 2) + '" y="' + (cy - r2) + '" width="' + width + '" height="' + (r2 - r1) +
        '" rx="' + width / 2 + '" fill="' + fill + '" transform="rotate(' + a + ' ' + cx + ' ' + cy + ')"/>';
    }
    return s;
  }
  function petals(cx, cy, dist, rx, ry, count, fill, stroke) {
    var s = '';
    for (var i = 0; i < count; i++) {
      var a = (360 / count) * i;
      s += '<ellipse cx="' + cx + '" cy="' + (cy - dist) + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '"' +
        (stroke ? ' stroke="' + stroke + '" stroke-width="1"' : '') + ' transform="rotate(' + a + ' ' + cx + ' ' + cy + ')"/>';
    }
    return s;
  }
  function ring(cx, cy, dist, r, count, attrs) {
    var s = '';
    for (var i = 0; i < count; i++) {
      var a = (Math.PI * 2 * i) / count;
      s += '<circle cx="' + (cx + Math.cos(a) * dist).toFixed(2) + '" cy="' + (cy + Math.sin(a) * dist).toFixed(2) + '" r="' + r + '" ' + attrs + '/>';
    }
    return s;
  }

  var ladybug =
    '<g>' +
    '<path d="M30 30 L16 22 M28 50 L10 50 M30 70 L16 80 M70 30 L84 22 M72 50 L90 50 M70 70 L84 80" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' +
    '<ellipse cx="50" cy="22" rx="15" ry="12" fill="' + INK + '"/>' +
    '<circle cx="44" cy="17" r="4.5" fill="#fff"/><circle cx="56" cy="17" r="4.5" fill="#fff"/>' +
    '<circle cx="44.5" cy="18" r="2.2" fill="' + INK + '"/><circle cx="55.5" cy="18" r="2.2" fill="' + INK + '"/>' +
    '<ellipse cx="53" cy="60" rx="33" ry="36" fill="#a31b22"/>' +
    '<ellipse cx="50" cy="57" rx="33" ry="36" fill="#dd2a2f"/>' +
    '<path d="M50 22 V93" stroke="' + INK + '" stroke-width="3"/>' +
    '<circle cx="36" cy="44" r="7" fill="' + INK + '"/><circle cx="64" cy="44" r="7" fill="' + INK + '"/>' +
    '<circle cx="31" cy="66" r="6" fill="' + INK + '"/><circle cx="69" cy="66" r="6" fill="' + INK + '"/>' +
    '<circle cx="42" cy="82" r="5" fill="' + INK + '"/><circle cx="58" cy="82" r="5" fill="' + INK + '"/>' +
    '<ellipse cx="34" cy="32" rx="7" ry="4" fill="#fff" opacity=".35" transform="rotate(-30 34 32)"/>' +
    '</g>';

  var leafPath = 'M50 4 C62 16 80 12 78 30 C94 34 98 52 82 58 C96 70 84 90 66 82 C62 96 38 96 34 82 C16 90 4 70 18 58 C2 52 6 34 22 30 C20 12 38 16 50 4 Z';

  var symbols = {
    ladybug: ['0 0 100 100', ladybug],
    'ladybug-leaf': ['0 0 100 100',
      '<path d="' + leafPath + '" fill="#2b8a57"/>' +
      '<path d="M50 96 V20 M50 50 L30 36 M50 50 L70 36 M50 70 L30 58 M50 70 L70 58" stroke="#1f6e44" stroke-width="2" fill="none" opacity=".6"/>' +
      '<g transform="translate(22 22) scale(.56)">' + ladybug + '</g>'],
    leaf: ['0 0 100 100', '<path d="' + leafPath + '" fill="currentColor"/>'],
    carrot: ['0 0 100 100',
      '<g style="stroke:var(--carrot-top,#2f9a52)" stroke-width="6" stroke-linecap="round" fill="none">' +
      '<path d="M50 30 L36 6"/><path d="M50 30 L46 2"/><path d="M50 30 L56 3"/><path d="M50 30 L66 8"/><path d="M50 30 L28 16"/><path d="M50 30 L73 18"/></g>' +
      '<path d="M32 30 Q50 22 68 30 Q62 66 52 96 Q50 100 48 96 Q38 66 32 30 Z" style="fill:var(--carrot,#f28a1a)"/>' +
      '<path d="M38 42 h9 M54 50 h8 M41 60 h7 M53 70 h6 M45 80 h5" style="stroke:var(--carrot-line,#b9580a)" stroke-width="3" stroke-linecap="round"/>'],
    sun: ['0 0 100 100',
      rays(50, 50, 30, 48, 12, 9, '#ffb81c') +
      '<circle cx="50" cy="50" r="31" fill="#ffd93b" stroke="#f5b301" stroke-width="2"/>' +
      '<path d="M37 45 q4 -5 8 0 M55 45 q4 -5 8 0" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<path d="M38 58 q12 12 24 0" stroke="#c0392b" stroke-width="3.5" fill="none" stroke-linecap="round"/>' +
      '<circle cx="33" cy="56" r="5" fill="#ff8f6b" opacity=".55"/><circle cx="67" cy="56" r="5" fill="#ff8f6b" opacity=".55"/>'],
    butterfly: ['0 0 100 80',
      '<g style="fill:var(--wing,#3d8fe0)">' +
      '<path d="M48 40 C30 4 4 8 8 28 C10 42 30 44 48 42Z"/><path d="M48 44 C30 46 14 58 22 70 C30 80 44 62 48 46Z"/>' +
      '<path d="M52 40 C70 4 96 8 92 28 C90 42 70 44 52 42Z"/><path d="M52 44 C70 46 86 58 78 70 C70 80 56 62 52 46Z"/></g>' +
      '<g style="fill:var(--wing2,#ffd93b)"><circle cx="24" cy="26" r="6"/><circle cx="76" cy="26" r="6"/><circle cx="32" cy="60" r="4"/><circle cx="68" cy="60" r="4"/></g>' +
      '<ellipse cx="50" cy="44" rx="4" ry="17" fill="' + INK + '"/>' +
      '<path d="M48 30 Q42 14 36 12 M52 30 Q58 14 64 12" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
      '<circle cx="36" cy="12" r="2.6" fill="' + INK + '"/><circle cx="64" cy="12" r="2.6" fill="' + INK + '"/>'],
    sunflower: ['0 0 100 100',
      petals(50, 50, 30, 8, 16, 16, '#ffc21a', '#e09b00') +
      '<circle cx="50" cy="50" r="20" fill="#6b3f1d"/>' + ring(50, 50, 12, 2.2, 10, 'fill="#3e230f"') + ring(50, 50, 5, 2, 5, 'fill="#3e230f"')],
    mushroom: ['0 0 100 100',
      '<path d="M38 56 Q36 82 42 92 Q50 96 58 92 Q64 82 62 56 Z" fill="#fff4dc" stroke="#e0cfa8" stroke-width="2"/>' +
      '<path d="M8 58 Q10 14 50 12 Q90 14 92 58 Q50 70 8 58 Z" fill="#e8322f"/>' +
      '<circle cx="30" cy="36" r="6" fill="#fff"/><circle cx="52" cy="26" r="5" fill="#fff"/><circle cx="70" cy="40" r="7" fill="#fff"/><circle cx="46" cy="48" r="4" fill="#fff"/><circle cx="20" cy="52" r="3" fill="#fff"/><circle cx="80" cy="56" r="3" fill="#fff"/>'],
    apple: ['0 0 100 100',
      '<path d="M50 28 C38 18 12 22 12 52 C12 78 32 96 50 88 C68 96 88 78 88 52 C88 22 62 18 50 28 Z" fill="#e53935"/>' +
      '<path d="M50 30 Q48 16 56 8" stroke="#6b3f1d" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<path d="M56 18 C66 6 82 10 82 14 C74 24 62 24 56 18 Z" fill="#43a047"/>' +
      '<ellipse cx="30" cy="46" rx="6" ry="10" fill="#fff" opacity=".35" transform="rotate(20 30 46)"/>'],
    pencil: ['0 0 100 100',
      '<g transform="rotate(45 50 50)"><rect x="40" y="4" width="20" height="66" rx="3" fill="#2f6fe4"/><rect x="40" y="4" width="7" height="66" fill="#5b93f2"/>' +
      '<rect x="40" y="4" width="20" height="10" rx="3" fill="#ff8fa3"/><rect x="40" y="13" width="20" height="5" fill="#c9ced8"/>' +
      '<path d="M40 70 L60 70 L50 94 Z" fill="#f4d3a1"/><path d="M46 84 L54 84 L50 94 Z" fill="' + INK + '"/></g>'],
    scissors: ['0 0 100 100',
      '<path d="M44 52 L84 12" stroke="#9aa3b5" stroke-width="9" stroke-linecap="round"/><path d="M56 52 L16 12" stroke="#b7bfce" stroke-width="9" stroke-linecap="round"/>' +
      '<circle cx="32" cy="72" r="15" fill="none" stroke="#f28a1a" stroke-width="8"/><circle cx="68" cy="72" r="15" fill="none" stroke="#f28a1a" stroke-width="8"/>' +
      '<circle cx="50" cy="50" r="4" fill="' + INK + '"/>'],
    notes: ['0 0 100 100',
      '<path d="M36 72 V22 L82 12 V62" stroke="' + INK + '" stroke-width="6" fill="none" stroke-linejoin="round"/>' +
      '<path d="M36 22 L82 12 V24 L36 34 Z" fill="' + INK + '"/>' +
      '<ellipse cx="26" cy="74" rx="13" ry="10" fill="#8e5bd6" transform="rotate(-20 26 74)"/><ellipse cx="72" cy="64" rx="13" ry="10" fill="#e53935" transform="rotate(-20 72 64)"/>'],
    cake: ['0 0 100 100',
      '<rect x="14" y="56" width="72" height="32" rx="6" fill="#ff9fb5"/><rect x="22" y="34" width="56" height="26" rx="6" fill="#fff1c9"/>' +
      '<path d="M14 64 q9 8 18 0 q9 8 18 0 q9 8 18 0 q9 8 18 0" stroke="#fff" stroke-width="4" fill="none"/>' +
      '<rect x="32" y="18" width="5" height="16" rx="2" fill="#3d8fe0"/><rect x="48" y="16" width="5" height="18" rx="2" fill="#2f9a52"/><rect x="64" y="18" width="5" height="16" rx="2" fill="#f28a1a"/>' +
      '<path d="M34.5 8 q4 5 0 9 q-4 -4 0 -9Z M50.5 6 q4 5 0 9 q-4 -4 0 -9Z M66.5 8 q4 5 0 9 q-4 -4 0 -9Z" fill="#ffb81c"/>' +
      '<circle cx="30" cy="46" r="3" fill="#e53935"/><circle cx="50" cy="44" r="3" fill="#e53935"/><circle cx="70" cy="46" r="3" fill="#e53935"/>'],
    teapot: ['0 0 100 100',
      '<path d="M22 46 Q22 86 50 86 Q78 86 78 46 Z" fill="#3d8fe0"/><path d="M78 54 Q94 50 92 36" stroke="#3d8fe0" stroke-width="8" fill="none" stroke-linecap="round"/>' +
      '<path d="M22 54 Q6 58 10 74 Q16 82 26 74" stroke="#3d8fe0" stroke-width="7" fill="none"/>' +
      '<rect x="28" y="38" width="44" height="10" rx="5" fill="#2a6fc0"/><circle cx="50" cy="32" r="6" fill="#2a6fc0"/>' +
      '<circle cx="40" cy="64" r="5" fill="#fff"/><circle cx="56" cy="70" r="4" fill="#fff"/><circle cx="62" cy="58" r="3" fill="#fff"/>'],
    pumpkin: ['0 0 100 100',
      '<path d="M50 26 Q52 12 62 8" stroke="#2f7a3f" stroke-width="7" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="30" cy="60" rx="22" ry="30" fill="#ef7d12"/><ellipse cx="70" cy="60" rx="22" ry="30" fill="#ef7d12"/><ellipse cx="50" cy="60" rx="20" ry="32" fill="#f8952c"/>'],
    drop: ['0 0 100 100',
      '<path d="M50 6 C66 34 82 50 82 66 A32 32 0 0 1 18 66 C18 50 34 34 50 6 Z" fill="#7cc8f2"/>' +
      '<circle cx="40" cy="62" r="3.5" fill="' + INK + '"/><circle cx="60" cy="62" r="3.5" fill="' + INK + '"/>' +
      '<path d="M42 74 q8 7 16 0" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>'],
    blossom: ['0 0 100 100', petals(50, 50, 22, 16, 20, 5, '#ffffff', '#e5dfe8') + '<circle cx="50" cy="50" r="9" fill="#ffd93b"/>' + ring(50, 50, 13, 1.6, 8, 'fill="#c9a227"')],
    fir: ['0 0 100 100',
      '<rect x="44" y="78" width="12" height="16" rx="2" fill="#7a4a24"/>' +
      '<path d="M50 12 L76 44 H62 L86 78 H14 L38 44 H24 Z" fill="#2b8a57" stroke="#1d6a41" stroke-width="2" stroke-linejoin="round"/>' +
      '<circle cx="40" cy="62" r="4.5" fill="#dd2a2f"/><circle cx="60" cy="56" r="4.5" fill="#ffd93b"/><circle cx="54" cy="70" r="4" fill="#7cc8f2"/><circle cx="46" cy="40" r="3.5" fill="#f28a1a"/><circle cx="68" cy="70" r="3.5" fill="#fff"/>' +
      '<polygon points="50,0 53.5,8 62,8.5 55.5,14 57.5,22 50,17.5 42.5,22 44.5,14 38,8.5 46.5,8" fill="#ffd93b" stroke="#e09b00" stroke-width="1.5" stroke-linejoin="round"/>'],
    lilac: ['0 0 100 100', ring(50, 40, 18, 7, 8, 'fill="#b48ad8"') + ring(50, 62, 12, 6, 6, 'fill="#9c6cc9"') + '<circle cx="50" cy="40" r="9" fill="#c9a5e6"/><circle cx="50" cy="80" r="6" fill="#8e5bd6"/>'],

    /* Popierinis zuikutis – kaip studijos viršelio nuotraukoje */
    rosette: ['0 0 100 132',
      '<path d="M30 62 C16 30 20 2 33 2 C46 2 47 32 43 62Z" fill="#fff"/>' +
      '<path d="M33 56 C25 32 27 12 33 12 C40 12 41 34 39 56Z" style="fill:var(--ear,#f2c94c)"/>' +
      '<path d="M70 62 C84 30 80 2 67 2 C54 2 53 32 57 62Z" fill="#fff"/>' +
      '<path d="M67 56 C75 32 73 12 67 12 C60 12 59 34 61 56Z" style="fill:var(--ear,#f2c94c)"/>' +
      '<circle cx="50" cy="82" r="35" fill="#eef0f7"/>' +
      '<circle cx="50" cy="82" r="17.5" fill="none" stroke="#c4c9da" stroke-width="35" stroke-dasharray="2.29 2.29"/>' +
      '<circle cx="50" cy="82" r="35" fill="none" stroke="#aeb4c8" stroke-width="1.2"/>' +
      '<ellipse cx="50" cy="91" rx="15" ry="11" fill="#fff"/>' +
      '<circle cx="39" cy="74" r="9" fill="#fff" stroke="#333" stroke-width="1"/><circle cx="41.5" cy="77" r="5" fill="#111"/>' +
      '<circle cx="61" cy="74" r="9" fill="#fff" stroke="#333" stroke-width="1"/><circle cx="58.5" cy="77" r="5" fill="#111"/>' +
      '<ellipse cx="50" cy="87.5" rx="4.5" ry="3.2" fill="#111"/>' +
      '<path d="M50 90 V94 M44.5 95 Q50 99 55.5 95" stroke="#111" fill="none" stroke-width="1.6" stroke-linecap="round"/>' +
      '<ellipse cx="35" cy="118" rx="11" ry="9" fill="#fff"/><ellipse cx="65" cy="118" rx="11" ry="9" fill="#fff"/>' +
      '<g style="fill:var(--ear,#f2c94c)" opacity=".85"><ellipse cx="35" cy="121" rx="4.5" ry="3.5"/><circle cx="29.5" cy="114" r="2.2"/><circle cx="35" cy="112" r="2.2"/><circle cx="40.5" cy="114" r="2.2"/>' +
      '<ellipse cx="65" cy="121" rx="4.5" ry="3.5"/><circle cx="59.5" cy="114" r="2.2"/><circle cx="65" cy="112" r="2.2"/><circle cx="70.5" cy="114" r="2.2"/></g>'],

    /* Studijos šeimininkas Zuikis (kostiumas su raudonu peteliške) */
    mascot: ['0 0 200 250',
      '<path d="M66 100 C46 44 52 6 74 4 C96 2 100 52 92 100Z" fill="#c8ccd8"/>' +
      '<path d="M71 92 C60 50 64 20 75 18 C86 16 88 54 86 92Z" fill="#ff8a5c"/>' +
      '<path d="M134 100 C154 44 148 6 126 4 C104 2 100 52 108 100Z" fill="#c8ccd8"/>' +
      '<path d="M129 92 C140 50 136 20 125 18 C114 16 112 54 114 92Z" fill="#ff8a5c"/>' +
      '<path d="M50 232 C44 186 64 164 100 164 C136 164 156 186 150 232 Q100 254 50 232Z" fill="#c8ccd8"/>' +
      '<path d="M72 236 C70 200 82 182 100 182 C118 182 130 200 128 236 Q100 246 72 236Z" fill="#fff"/>' +
      '<ellipse cx="66" cy="238" rx="18" ry="9" fill="#b3b8c6"/><ellipse cx="134" cy="238" rx="18" ry="9" fill="#b3b8c6"/>' +
      '<ellipse cx="100" cy="122" rx="62" ry="52" fill="#c8ccd8"/>' +
      '<ellipse cx="100" cy="138" rx="46" ry="34" fill="#fff"/>' +
      '<ellipse cx="80" cy="110" rx="15" ry="18" fill="#fff" stroke="' + INK + '" stroke-width="3.5"/>' +
      '<ellipse cx="120" cy="110" rx="15" ry="18" fill="#fff" stroke="' + INK + '" stroke-width="3.5"/>' +
      '<circle cx="84" cy="115" r="7.5" fill="' + INK + '"/><circle cx="116" cy="115" r="7.5" fill="' + INK + '"/>' +
      '<circle cx="86.5" cy="112" r="2.4" fill="#fff"/><circle cx="118.5" cy="112" r="2.4" fill="#fff"/>' +
      '<path d="M90 132 Q100 124 110 132 Q100 146 90 132Z" fill="#ff6a3d"/>' +
      '<path d="M100 141 V147 M86 146 Q100 158 114 146" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<rect x="92.5" y="150" width="7.5" height="11" rx="2" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' +
      '<rect x="100" y="150" width="7.5" height="11" rx="2" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' +
      '<circle cx="64" cy="142" r="8" fill="#ffb0b0" opacity=".6"/><circle cx="136" cy="142" r="8" fill="#ffb0b0" opacity=".6"/>' +
      '<path d="M60 138 L36 132 M60 146 L36 150 M140 138 L164 132 M140 146 L164 150" stroke="#9aa0b0" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M100 178 L70 162 L70 196Z" fill="#e02727"/><path d="M100 178 L130 162 L130 196Z" fill="#e02727"/>' +
      '<circle cx="100" cy="178" r="9" fill="#b81b1b"/>'],

    /* Logotipas: zuikutis su mėlynu pieštuku ir morka */
    logo: ['0 0 120 120',
      '<circle cx="60" cy="60" r="58" fill="#fff"/>' +
      '<path d="M5 78 Q60 62 115 78 A58 58 0 0 1 5 78Z" fill="#9fd66b"/>' +
      '<circle cx="22" cy="88" r="3" fill="#ffd93b"/><circle cx="96" cy="92" r="3" fill="#fff"/><circle cx="84" cy="100" r="2.5" fill="#ff8fa3"/>' +
      '<path d="M62 50 C54 24 58 6 66 6 C74 6 74 28 70 50Z" fill="#d9dce6"/><path d="M64 46 C59 28 61 14 66 14 C71 14 71 30 68 46Z" fill="#ffb3c1"/>' +
      '<path d="M76 52 C78 26 88 12 94 15 C100 18 92 38 82 54Z" fill="#d9dce6"/><path d="M79 49 C82 32 88 22 92 24 C95 27 89 40 82 50Z" fill="#ffb3c1"/>' +
      '<ellipse cx="72" cy="66" rx="22" ry="19" fill="#e9ebf2"/>' +
      '<ellipse cx="74" cy="72" rx="13" ry="10" fill="#fff"/>' +
      '<circle cx="66" cy="62" r="3.2" fill="' + INK + '"/><circle cx="80" cy="62" r="3.2" fill="' + INK + '"/>' +
      '<circle cx="67" cy="61" r="1" fill="#fff"/><circle cx="81" cy="61" r="1" fill="#fff"/>' +
      '<ellipse cx="73" cy="69" rx="3" ry="2.2" fill="#ff6a3d"/>' +
      '<path d="M73 71 v3 M68 74 q5 4 10 0" stroke="' + INK + '" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
      '<g transform="rotate(-38 60 80)"><rect x="24" y="76" width="70" height="9" rx="2" fill="#2f6fe4"/><rect x="24" y="76" width="70" height="3" fill="#6aa0f5"/><path d="M24 76 L12 80.5 L24 85Z" fill="#f4d3a1"/><path d="M16 79 L12 80.5 L16 82Z" fill="' + INK + '"/></g>' +
      '<g transform="rotate(-20 28 34)"><path d="M14 34 Q28 28 44 32 Q30 40 14 36Z" fill="#f28a1a"/><path d="M44 32 l8 -6 M44 32 l9 -1 M44 32 l7 5" stroke="#2f9a52" stroke-width="3" stroke-linecap="round"/></g>' +
      '<text x="20" y="64" font-family="Baloo 2, Nunito, sans-serif" font-weight="800" font-size="20" fill="#2f6fe4">=2</text>' +
      '<text x="22" y="48" font-family="Nunito, sans-serif" font-weight="800" font-size="13" fill="#2f6fe4">+</text>' +
      '<circle cx="60" cy="60" r="56.5" fill="none" stroke="#2747c9" stroke-width="3"/>'],

    /* UI piktogramos */
    'i-phone': ['0 0 24 24', '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>'],
    'i-chat': ['0 0 24 24', '<path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 10h.01M12 10h.01M16 10h.01"/>'],
    'i-pin': ['0 0 24 24', '<path d="M12 22s7-7.2 7-12.5A7 7 0 0 0 5 9.5C5 14.8 12 22 12 22z"/><circle cx="12" cy="9.5" r="2.5"/>'],
    'i-clock': ['0 0 24 24', '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'],
    'i-calendar': ['0 0 24 24', '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>'],
    'i-users': ['0 0 24 24', '<circle cx="9" cy="8" r="4"/><path d="M2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1"/><path d="M16 4a4 4 0 0 1 0 8M22 21v-1a6 6 0 0 0-4-5.6"/>'],
    'i-check': ['0 0 24 24', '<path d="M5 12l5 5L20 7"/>'],
    'i-x': ['0 0 24 24', '<path d="M6 6l12 12M18 6L6 18"/>'],
    'i-search': ['0 0 24 24', '<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5"/>'],
    'i-send': ['0 0 24 24', '<path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/>'],
    'i-home': ['0 0 24 24', '<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'],
    'i-inbox': ['0 0 24 24', '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5h13L22 12v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z"/>'],
    'i-smile': ['0 0 24 24', '<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5s1.3 1.8 3.5 1.8 3.5-1.8 3.5-1.8M9 9.5h.01M15 9.5h.01"/>'],
    'i-mail': ['0 0 24 24', '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 7l10 7 10-7"/>'],
    'i-sms': ['0 0 24 24', '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>'],
    'i-alert': ['0 0 24 24', '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>'],
    'i-nocamera': ['0 0 24 24', '<path d="M2 2l20 20"/><path d="M9 4h6l2 3h3a2 2 0 0 1 2 2v9M16.5 16.5A4 4 0 0 1 9.5 11M20 20H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h2"/>'],
    'i-euro': ['0 0 24 24', '<path d="M18 7a7 7 0 1 0 0 10M4 10h10M4 14h10"/>'],
    'i-logout': ['0 0 24 24', '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>'],
    'i-chevron': ['0 0 24 24', '<path d="M9 6l6 6-6 6"/>'],
    'i-back': ['0 0 24 24', '<path d="M19 12H5M11 18l-6-6 6-6"/>'],
    'i-arrow': ['0 0 24 24', '<path d="M5 12h14M13 6l6 6-6 6"/>'],
    'i-plus': ['0 0 24 24', '<path d="M12 5v14M5 12h14"/>'],
    'i-cake': ['0 0 24 24', '<path d="M4 21v-8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8M2 21h20M4 16c2 1.5 4 1.5 6 0s4-1.5 6 0 4 1.5 4 0M12 7v4M12 3.5c.8.8.8 2 0 2.5-.8-.5-.8-1.7 0-2.5z"/>'],
    'i-refresh': ['0 0 24 24', '<path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5"/>'],
    'i-external': ['0 0 24 24', '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'],
    'i-facebook': ['0 0 24 24', '<path d="M15 3h-2.5A4.5 4.5 0 0 0 8 7.5V10H5v4h3v7h4v-7h3l1-4h-4V7.5a.5.5 0 0 1 .5-.5H15z"/>'],
    'i-star': ['0 0 24 24', '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>'],
    'i-heart': ['0 0 24 24', '<path d="M12 20s-8-4.8-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.2 12 20 12 20z"/>'],
    'i-note': ['0 0 24 24', '<path d="M5 3h10l4 4v14H5z"/><path d="M14 3v5h5M8 12h8M8 16h6"/>'],
  };

  var out = '<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true">';
  for (var id in symbols) {
    var isIcon = id.indexOf('i-') === 0;
    out += '<symbol id="' + id + '" viewBox="' + symbols[id][0] + '"' +
      (isIcon ? ' fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"' : '') +
      '>' + symbols[id][1] + '</symbol>';
  }
  out += '</svg>';
  document.body.insertAdjacentHTML('afterbegin', out);

  /* Nėrinių servetėlė (kaip po boružėmis nuotraukoje) */
  window.zDoily = function () {
    var c = 200, s = '<svg viewBox="0 0 400 400" class="doily" aria-hidden="true">';
    s += ring(c, c, 186, 14, 40, 'fill="#fffdf6" stroke="#e9e1cf" stroke-width="1.5"');
    s += '<circle cx="200" cy="200" r="186" fill="#fffdf6"/>';
    s += ring(c, c, 186, 5, 40, 'fill="none" stroke="#e3d9c3" stroke-width="1.5"');
    s += '<circle cx="200" cy="200" r="168" fill="none" stroke="#e8dfca" stroke-width="2" stroke-dasharray="3 7"/>';
    s += petals(c, c, 120, 22, 40, 16, 'none', '#e3d9c3');
    s += ring(c, c, 140, 8, 28, 'fill="none" stroke="#e3d9c3" stroke-width="1.5"');
    s += '<circle cx="200" cy="200" r="96" fill="none" stroke="#e8dfca" stroke-width="2" stroke-dasharray="2 6"/>';
    s += petals(c, c, 56, 12, 24, 12, 'none', '#e3d9c3');
    s += ring(c, c, 80, 4, 24, 'fill="#efe7d4"');
    s += '<circle cx="200" cy="200" r="30" fill="none" stroke="#e3d9c3" stroke-width="2"/>';
    s += ring(c, c, 18, 3, 10, 'fill="#efe7d4"');
    return s + '</svg>';
  };
})();
