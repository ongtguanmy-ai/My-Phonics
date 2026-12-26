// The characters and garden are paintings in pictures/. Everything else is drawn here.
const INK = '#4A3126', SNOW = '#FBFDFC', SHADE = '#D3D3E8', BERRY = '#C92F54', GOLD = '#F6B32E', GRASS = '#6DAA3B', LEAF = '#3F7A34', BARK = '#7B4B32', TAN = '#C98F5F', PEACH = '#F3B7A0', STEEL = '#A9BCC4', TEAL = '#1D6F78';
const line = (w = 4.5) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const p = (d, fill = 'none', extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
const c = (x, y, r, fill = 'none', extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
const e = (x, y, rx, ry, fill = 'none', extra = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
const bare = 'stroke="none"';
const eye = (x, y, r = 5) => c(x, y, r, INK, bare) + c(x + r * .35, y - r * .35, r * .35, SNOW, bare);

// 120 by 120 each.
const PICS = {
  mountain: p('M6 102L46 30l18 28 14-20 36 64z', '#6E93A0') + p('M46 30l18 28-8 8-9-8-9 9-7-9z', SNOW) + p('M78 38l15 27-9-3-7 6-9-13z', SNOW) + p('M4 102h112'),
  mouse: p('M92 88q22 4 18-22-2-12-12-8') + p('M30 86q-4-38 34-38 34 2 32 40z', STEEL) + c(56, 40, 17, STEEL) + c(56, 40, 8, PEACH, bare) + p('M12 78q12-34 44-26l-2 36H26q-12 0-14-10z', STEEL) + eye(36, 66, 4) + c(12, 78, 5, BERRY) + p('M28 80l-16 8M30 84l-10 12M44 88v8M80 88v8', 'none', `stroke-width="4"`),
  duck: p('M48 92v14h-10M66 92v14H56', 'none', `stroke="#E77A2F" stroke-width="6"`) + p('M28 66q0 30 34 30 42 0 46-40-14 6-26 0-10-8-26-6z', '#FFD45E') + p('M58 70q8 16 28 8', 'none') + c(42, 40, 23, '#FFD45E') + p('M22 40q-12 0-16 8 10 8 20 4z', '#E77A2F') + eye(38, 34, 4),
  dinosaur: p('M24 88v16h14V92M66 90v14h14V84', LEAF) + p('M38 60l4-14 10 10 6-14 10 12 10-10 2 16z', GOLD) + p('M10 34q0-16 18-16 16 0 16 18v14q22-6 40 6 14 10 30 28-20 6-32 0-4 10-20 10H36Q22 92 22 74V52Q10 48 10 34z', '#74BF4F') + eye(26, 32, 4) + p('M12 42q8 4 14 0', 'none', `stroke-width="4"`) + c(48, 70, 5, LEAF, bare) + c(64, 74, 4, LEAF, bare),
  snake: p('M22 100h64q18 0 18-15T86 70H42q-16 0-16-15t16-15h36', 'none', `stroke-width="24"`) + p('M22 100h64q18 0 18-15T86 70H42q-16 0-16-15t16-15h36', 'none', `stroke="#74BF4F" stroke-width="14"`) + p('M40 100h.1M62 100h.1M52 70h.1M74 70h.1M46 40h.1', 'none', `stroke="${GOLD}" stroke-width="8"`) + p('M102 34h12M114 34l5-4M114 34l5 4', 'none', `stroke="${BERRY}" stroke-width="3"`) + p('M72 38q2-18 18-18 16 2 16 16 0 14-18 14-14 0-16-12z', '#74BF4F') + eye(90, 32, 4),
  mat: p('M24 42h72l18 48H6z', BERRY) + p('M34 52h52l10 28H24z', GOLD) + c(60, 66, 9, SNOW) + p('M10 90l-4 10M28 90l-2 10M46 90l-1 10M64 90v10M82 90l1 10M100 90l3 10', 'none', `stroke-width="4"`),
  sad: p('M22 58q0-42 38-42t38 42q0 46-38 46T22 58z', PEACH) + p('M20 58q-4-46 40-46t40 46q-8-22-30-26-30 16-50 26z', BARK) + p('M36 50l12-4M84 50l-12-4', 'none', `stroke-width="4"`) + eye(44, 60, 4) + eye(76, 60, 4) + p('M46 88q14-14 28 0') + p('M40 68q-7 11 0 16 7-5 0-16z', '#58B5D6', `stroke-width="3"`),
  dad: p('M20 110q2-26 40-26t40 26z', TEAL) + p('M28 48q0-34 32-34t32 34q0 44-32 44T28 48z', PEACH) + p('M26 46q-2-36 34-36t34 36q-8-16-20-18-26 6-48 18z', INK) + p('M28 58q8 4 14 2 18-8 36 0 8 2 14-2 0 38-32 38T28 58z', INK) + p('M45 71q15 18 30 0z', SNOW, bare) + eye(48, 48, 4) + eye(72, 48, 4),
  map: p('M12 30l32-10 32 10 32-10v70l-32 10-32-10-32 10z', '#F4E3B2') + p('M44 20v70M76 30v70', 'none', `stroke-width="3"`) + p('M12 72q16-14 32-2v20l-32 10z', '#8FCBD8', `stroke-width="3"`) + p('M24 48q18-10 28 6t28 4', 'none', `stroke="${BARK}" stroke-width="4" stroke-dasharray="2 9"`) + p('M86 50l12 12M98 50L86 62', 'none', `stroke="${BERRY}" stroke-width="6"`),
  sun: Array.from({ length: 10 }, (_, i) => `<path d="M60 16l8 16H52z" fill="${GOLD}" transform="rotate(${i * 36} 60 60)"/>`).join('') + c(60, 60, 27, '#FFD45E') + eye(51, 57, 4) + eye(69, 57, 4) + p('M50 68q10 9 20 0'),
  sock: p('M42 14h34v46q0 8 9 13l14 9q9 7 4 17-6 11-20 8L50 95q-10-4-9-16z', BERRY) + p('M42 14h34v15H42z', SNOW) + p('M42 42h34M42 54h34', 'none', `stroke="${GOLD}"`) + p('M84 74q-6 14 1 32', 'none'),
  soap: p('M22 62q0-14 14-14h48q14 0 14 14v18q0 14-14 14H36q-14 0-14-14z', '#8CCB9B') + p('M38 64h44v12H38z', '#B9E3C2') + c(40, 36, 11, SNOW) + c(60, 26, 8, SNOW) + c(76, 36, 13, SNOW) + c(94, 24, 6, SNOW),
  ant: p('M34 74l-10 24M54 76l-4 24M70 74l8 24M48 72l-20 22M64 74l0 26') + e(28, 62, 20, 16, '#9A3B26') + e(58, 64, 14, 11, '#9A3B26') + c(86, 54, 18, '#B94A30') + p('M88 36q2-14 12-16M96 39q8-10 16-8') + eye(92, 52, 4) + p('M86 62q7 5 12-1'),
  apple: p('M60 40q-14-12-28-3-16 11-10 36 6 28 24 30 8 0 14-4 6 4 14 4 18-2 24-30 6-25-10-36-14-9-28 3z', BERRY) + p('M60 40q-2-14 6-24', 'none') + p('M66 26q12-14 28-8-8 16-28 8z', GRASS) + p('M36 56q-4 8-1 18', 'none', `stroke="${PEACH}" stroke-width="6"`),
  arrow: p('M20 52h50V32l34 28-34 28V68H20z', GOLD),
  tap: p('M20 40h44q30 0 30 30v10H72V72q0-8-8-8H20z', STEEL) + p('M12 32h12v40H12z', STEEL) + p('M46 40V26M32 22h28', 'none', `stroke-width="9"`) + p('M83 88q-9 13 0 19 9-6 0-19z', '#58B5D6'),
  tent: p('M60 22L10 100h100z', '#E77A2F') + p('M60 22L42 100h36z', TEAL) + p('M60 22v78') + p('M60 22l0-10 16 5-16 6', BERRY),
  tin: p('M30 28v66q30 14 60 0V28', STEEL) + p('M30 46v32q30 14 60 0V46q-30 14-60 0z', BERRY) + e(60, 28, 30, 10, '#DCE6EA') + c(60, 70, 10, GOLD),
  pig: p('M96 62q14-6 8-16', 'none') + p('M34 84v18h12V88M74 88v14h12V82', '#EE9BA0') + e(60, 64, 40, 29, '#F5ADB0') + p('M30 44l-6-18 20 8z', '#EE9BA0') + p('M52 38l12-14 2 18z', '#EE9BA0') + e(34, 68, 13, 10, '#EE8D95') + c(30, 68, 1.6, INK) + c(38, 68, 1.6, INK) + eye(34, 52, 4) + eye(52, 53, 4),
  pan: p('M72 62l40-20', 'none', `stroke-width="17"`) + p('M74 61l36-18', 'none', `stroke="${BARK}" stroke-width="9"`) + e(46, 70, 36, 26, '#55707A') + e(46, 67, 26, 17, '#34505A') + e(46, 67, 16, 10, SNOW, bare) + c(47, 66, 6, GOLD, bare),
  pin: p('M58 46L30 104', 'none', `stroke-width="7"`) + p('M58 46L30 104', 'none', `stroke="${STEEL}" stroke-width="3"`) + c(68, 32, 20, BERRY) + p('M60 26q4-6 10-5', 'none', `stroke="${PEACH}"`),
  igloo: p('M12 94q0-62 48-62t48 62z', '#E9F3F5') + p('M17 72h86M29 51h62M46 34v17M74 34v17M36 52v19M60 32v20M84 52v19', 'none', `stroke="#8FB3BA" stroke-width="4"`) + p('M38 94V82q0-20 22-20t22 20v12z', '#DCEBEE') + p('M48 94V84q0-12 12-12t12 12v10z', INK),
  insect: p('M34 50L18 40M30 68H12M36 84L20 98M86 50l16-10M90 68h18M84 84l16 14') + p('M50 30q-4-14-14-14M70 30q4-14 14-14') + c(60, 36, 16, INK) + e(60, 70, 32, 34, '#3E9C6B') + p('M60 38v66') + c(46, 62, 6, GOLD, bare) + c(74, 62, 6, GOLD, bare) + c(48, 84, 5, GOLD, bare) + c(72, 84, 5, GOLD, bare) + c(54, 31, 4, SNOW, bare) + c(66, 31, 4, SNOW, bare),
  ink: p('M48 40h24v12q22 8 22 32v14q0 6-6 6H32q-6 0-6-6V84q0-24 22-32z', '#DCEBEE') + p('M29 74h62v24q0 3-4 3H33q-4 0-4-3z', '#2C3E93', bare) + p('M48 40h24v12q22 8 22 32v14q0 6-6 6H32q-6 0-6-6V84q0-24 22-32z') + p('M44 26h32v14H44z', BARK) + p('M100 106q8-6 14 0-6 6-14 0z', '#2C3E93'),
  net: p('M58 62L20 108', 'none', `stroke-width="13"`) + p('M58 62L20 108', 'none', `stroke="${TAN}" stroke-width="5"`) + p('M46 34q-6 40 30 62 34-10 32-46z', '#E3F1EE') + p('M56 44q2 30 24 48M72 46q0 26 12 46M90 48q2 24-4 42M49 56l58 10M54 72l48 8', 'none', `stroke="#6E9A9C" stroke-width="3"`) + `<ellipse cx="78" cy="38" rx="34" ry="14" fill="none" stroke="${INK}" stroke-width="10" transform="rotate(12 78 38)"/><ellipse cx="78" cy="38" rx="34" ry="14" fill="none" stroke="${GOLD}" stroke-width="4" transform="rotate(12 78 38)"/>`,
  nest: e(42, 52, 13, 17, '#8FCBD8') + e(62, 48, 13, 18, '#8FCBD8') + e(82, 52, 13, 17, '#8FCBD8') + p('M12 58q48 20 96 0 0 44-48 44T12 58z', TAN) + p('M22 72q20 14 46 10M40 90q24 6 48-10M60 74q22 2 38-8M28 84l14-8M80 92l10-14', 'none', `stroke="${BARK}" stroke-width="4"`),
  nut: `<g transform="rotate(28 60 60)">${p('M60 8q26 0 26 26 0 12-7 22 11 10 11 26 0 28-30 28T30 82q0-16 11-26-7-10-7-22Q34 8 60 8z', '#DDAE73')}${p('M60 20v14M48 28v12M72 28v12M50 50l20 8M70 50l-20 8M46 74v16M60 70v18M74 74v16M53 94v6M68 94v6', 'none', `stroke="${BARK}" stroke-width="4"`)}</g>`,
  nap: p('M10 38v62M110 66v34', 'none', `stroke-width="9"`) + p('M12 72h96v18H12z', BARK) + p('M16 54h30q8 0 8 10v8H16z', SNOW) + c(44, 56, 15, PEACH) + p('M30 50q4-14 18-11 12 3 10 14-14-6-28-3z', BARK) + p('M40 58q3 3 6 0M50 58q3 3 6 0', 'none', `stroke-width="3"`) + p('M56 58q26-8 46 6l6 12H50q-2-12 6-18z', TEAL) + p('M74 16h14L74 32h14M96 6h9l-9 11h9', 'none', `stroke-width="4"`),
  sit: p('M76 24v80M34 72v32M30 72h46', 'none', `stroke-width="12"`) + p('M76 24v80M34 72v32M30 72h46', 'none', `stroke="${TAN}" stroke-width="4"`) + p('M52 42h18v28H36v28H24V60q0-6 6-6h22z', BERRY) + c(60, 26, 15, PEACH) + p('M46 24q2-15 18-13 14 3 11 21-6-10-29-8z', BARK) + eye(53, 28, 2.6) + p('M52 34q3 2 6 0', 'none', `stroke-width="3"`) + p('M22 96h16v9H16q0-7 6-9z', INK),
  cat: p('M88 92q22-4 16-30-2-8-8-6', 'none', `stroke-width="12"`) + p('M88 92q22-4 16-30-2-8-8-6', 'none', `stroke="#E58A35" stroke-width="5"`) + p('M34 104q-4-44 26-44t30 44z', '#E58A35') + p('M28 18l6 18M88 18l-6 18') + p('M30 14l16 14h28l16-14 2 30q0 26-32 26T28 44z', '#E58A35') + eye(47, 42) + eye(73, 42) + p('M56 51h8l-4 5zM60 56q-5 6-10 2M60 56q5 6 10 2', BERRY, `stroke-width="3"`) + p('M36 52l-20-3M36 57l-18 4M84 52l20-3M84 57l18 4', 'none', `stroke-width="3"`),
  hat: p('M34 76V34q26-12 52 0v42z', TEAL) + p('M34 62q26 10 52 0v14q-26 10-52 0z', GOLD) + p('M12 78q48-14 96 0 0 16-48 16T12 78z', TEAL),
  dog: p('M38 104q-4-40 22-40t24 40z', TAN) + p('M30 24h60q6 0 5 22-2 28-35 28T25 46q-1-22 5-22z', TAN) + p('M30 24q-20 0-20 26 0 12 12 12 10-6 12-34zM90 24q20 0 20 26 0 12-12 12-10-6-12-34z', BARK) + eye(47, 42) + eye(73, 42) + e(60, 54, 8, 6, INK) + p('M60 60v5q-6 5-11 1M60 65q6 5 11 1', 'none', `stroke-width="4"`),
  frog: p('M22 98q-14-26 14-34h48q28 8 14 34z', '#5BA63C') + p('M18 100q12-20 28 0M74 100q16-20 28 0', '#5BA63C') + e(60, 62, 36, 24, '#74BF4F') + c(40, 36, 14, '#74BF4F') + c(80, 36, 14, '#74BF4F') + eye(40, 35, 7) + eye(80, 35, 7) + p('M38 64q22 16 44 0'),
  van: p('M8 90V32q0-8 8-8h58q6 0 9 5l14 26 9 4q6 3 6 10v21z', '#E77A2F') + p('M74 36h6l12 22H74z', '#CFE6EC') + p('M62 24v66M8 68h54') + p('M20 38h28v14H20z', SNOW) + p('M66 66h7', 'none') + c(34, 92, 12, INK) + c(34, 92, 4, SNOW, bare) + c(88, 92, 12, INK) + c(88, 92, 4, SNOW, bare),
  moon: p('M74 14q-46 2-50 44-1 44 48 48 14 0 24-8-36-2-38-40 0-30 16-44z', '#FFDC73') + c(44, 52, 4, GOLD, bare) + c(42, 74, 6, GOLD, bare) + p('M96 26l3 8 8 2-7 5 1 9-7-5-8 4 3-9-6-6h9z', GOLD, `stroke-width="4"`),
  spoon: `<g transform="rotate(35 60 60)">${p('M55 52h10l3 56q-8 7-16 0z', STEEL)}${e(60, 32, 19, 26, '#C6D5DB')}${e(60, 32, 10, 16, '#E8F0F3', bare)}</g>`,
  clock: p('M36 92l-8 14M84 92l8 14', 'none', `stroke-width="7"`) + p('M24 34q0-18 18-20M96 34q0-18-18-20', BERRY) + c(60, 60, 42, BERRY) + c(60, 60, 31, SNOW) + p('M60 60V40M60 60l14 8') + p('M60 33v2M60 85v2M33 60h2M85 60h2', 'none', `stroke-width="4"`),
  goat: p('M36 78v26h9V82M78 78v26h9V76', '#E6DACA') + p('M94 56q12-6 10-16-10 0-14 10z', '#F4EDE2') + p('M34 54q30-8 62 2 6 26-10 30H44q-14-6-10-32z', '#F4EDE2') + p('M26 26Q20 8 34 6M38 26Q38 10 50 10', 'none', `stroke="${BARK}" stroke-width="6"`) + p('M20 34q14-16 30 0l-3 24q-6 12-16 10-10-2-11-14z', '#F4EDE2') + p('M48 32l16-2-10 12z', '#E6DACA') + p('M26 66l5 16 6-15z', SNOW) + eye(30, 40, 3.6) + eye(43, 40, 3.6) + p('M29 55q5 4 10 0', 'none', `stroke-width="3"`),
  gate: p('M12 28h12v76H12zM96 28h12v76H96z', BARK) + p('M24 42h72v10H24zM24 62h72v10H24zM24 82h72v10H24z', TAN) + p('M30 90L90 46', 'none', `stroke-width="11"`) + p('M30 90L90 46', 'none', `stroke="${TAN}" stroke-width="4"`) + c(90, 67, 4, GOLD),
  octopus: [[30, 74, -20], [44, 84, -10], [76, 84, 10], [90, 74, 20]].map(([x, y, k]) => p(`M${x} ${y - 14}q${k * .2} 20 ${k} 24t${-k * .2} 14`, 'none', `stroke-width="16"`) + p(`M${x} ${y - 14}q${k * .2} 20 ${k} 24t${-k * .2} 14`, 'none', `stroke="#D9669A" stroke-width="7"`)).join('') + p('M60 80v28', 'none', `stroke-width="16"`) + p('M60 80v28', 'none', `stroke="#D9669A" stroke-width="7"`) + p('M22 50q0-40 38-40t38 40q0 32-38 32T22 50z', '#E58BB3') + eye(46, 46, 6) + eye(74, 46, 6) + p('M50 62q10 9 20 0'),
  orange: c(60, 66, 42, '#F08A24') + p('M60 26q2-10 0-14', 'none') + p('M62 24q14-16 32-8-8 18-32 8z', GRASS) + p('M36 62q2-14 14-20', 'none', `stroke="#FFC06A" stroke-width="6"`) + p('M60 84h.1M74 72h.1M80 88h.1M50 94h.1', 'none', `stroke="#C6650F" stroke-width="4"`),
  cup: p('M84 46h10q16 0 16 18t-20 20h-8', 'none', `stroke-width="13"`) + p('M84 46h10q16 0 16 18t-20 20h-8', 'none', `stroke="#58B5D6" stroke-width="5"`) + p('M22 34h66l-6 58q-1 10-11 10H39q-10 0-11-10z', '#58B5D6') + p('M25 58h60l-2 16H27z', SNOW) + p('M44 24q-6-8 0-16M62 24q-6-8 0-16', 'none', `stroke="${STEEL}" stroke-width="4"`),
  car: p('M6 86V68q0-10 12-12l16-4 14-20q4-6 12-6h18q8 0 12 6l12 20 8 4q6 4 6 12v18z', BERRY) + p('M44 52l10-14q2-3 6-3h6v17zM74 35h6q4 0 6 3l8 14H74z', '#CFE6EC') + p('M70 54v30M78 62h6', 'none', `stroke-width="4"`) + c(14, 68, 4, GOLD) + c(32, 88, 13, INK) + c(32, 88, 5, SNOW, bare) + c(90, 88, 13, INK) + c(90, 88, 5, SNOW, bare),
  king: p('M18 110q4-26 42-26t42 26z', BERRY) + p('M30 58q0-26 30-26t30 26q0 36-30 36T30 58z', PEACH) + p('M30 62q6 6 14 2 16-8 32 0 8 4 14-2 0 38-30 38T30 62z', '#8A5A3A') + p('M50 74q10 9 20 0z', SNOW, `stroke-width="3"`) + eye(48, 52, 4) + eye(72, 52, 4) + p('M28 42V12l14 13L60 8l18 17 14-13v30q-32-10-64 0z', GOLD) + c(60, 27, 4, BERRY, bare),
  key: p('M54 54l50 44', 'none', `stroke-width="17"`) + p('M84 80l-12 14M98 92l-10 12', 'none', `stroke-width="15"`) + p('M84 80l-12 14M98 92l-10 12M54 54l50 44', 'none', `stroke="${GOLD}" stroke-width="7"`) + c(38, 40, 28, GOLD) + c(38, 40, 11, SNOW),
  kite: p('M62 72q-24 8-20 20t-18 18', 'none') + p('M42 82l-10-6 2 14zM42 82l12 4-10 8zM32 100l-12-2 8 12z', GOLD, `stroke-width="3"`) + p('M78 6l28 36-44 34L38 22z', '#58B5D6') + p('M78 6l28 36-34-8z', BERRY) + p('M72 34L62 76 38 22z', GOLD) + p('M78 6L62 76M38 22l68 20', 'none', `stroke-width="4"`),
  umbrella: p('M60 56v40q0 12 11 12t11-11', 'none', `stroke-width="11"`) + p('M60 56v40q0 12 11 12t11-11', 'none', `stroke="${TAN}" stroke-width="3"`) + p('M60 12V6') + p('M8 62q4-48 52-50 48 2 52 50-8-10-17-10T78 62q-8-10-18-10T42 62q-8-10-17-10T8 62z', BERRY) + p('M42 62q0-36 18-50 18 14 18 50-8-10-18-10T42 62z', GOLD),
  underpants: p('M14 30h92l-4 30q-24 4-30 32H48Q42 64 18 60z', SNOW) + p('M14 30h92l-2 13H16z', TEAL) + [[36, 54], [60, 58], [84, 54], [60, 78]].map(([x, y]) => c(x, y, 5, BERRY, bare)).join(''),
  ball: c(60, 60, 46, SNOW) + p('M60 14q-34 20-32 60 2 14 10 24Q14 88 14 60t46-46z', BERRY) + p('M60 14q34 20 32 60-2 14-10 24 24-10 24-38T60 14z', '#58B5D6') + p('M60 14q-18 40 0 92 18-52 0-92z', GOLD),
  bus: p('M8 92V30q0-12 12-12h82q10 0 10 12v62z', BERRY) + p('M18 30h18v20H18zM44 30h18v20H44zM70 30h16v20H70z', '#CFE6EC') + p('M94 30h18v50H94z', '#CFE6EC') + p('M8 62h84', 'none', `stroke="${SNOW}" stroke-width="6"`) + c(32, 94, 12, INK) + c(32, 94, 4, SNOW, bare) + c(86, 94, 12, INK) + c(86, 94, 4, SNOW, bare),
  bed: p('M12 24v80M108 58v46', 'none', `stroke-width="11"`) + p('M14 74h92v18H14z', TAN) + p('M18 58q0-10 10-10h14q10 0 10 10v16H18z', SNOW) + p('M44 74q0-18 18-18h32q12 0 12 14v10H44z', '#58B5D6') + p('M62 66h.1M78 70h.1M94 66h.1', 'none', `stroke="${SNOW}" stroke-width="7"`),
  box: p('M14 44l46 16v50L14 92z', TAN) + p('M106 44L60 60v50l46-18z', '#DDAE73') + p('M14 44l46-16 46 16-46 16z', BARK) + p('M14 44l46 16-14 14L2 56zM106 44L60 60l14 14 44-18z', '#E8C08C'),
  bag: p('M40 44V32q0-20 20-20t20 20v12', 'none', `stroke-width="11"`) + p('M40 44V32q0-20 20-20t20 20v12', 'none', `stroke="${GOLD}" stroke-width="3"`) + p('M20 40h80l8 62q0 6-6 6H18q-6 0-6-6z', '#8E63B0') + p('M34 62h52v28H34z', GOLD) + c(60, 76, 6, SNOW),
  fish: p('M78 60l32-24q-6 24 0 48z', '#F08A24') + p('M46 32q16-18 30-8l-4 16zM52 88q8 14 20 10l-2-16z', '#F08A24') + p('M8 62q20-34 48-32 24 2 34 30-10 30-34 32Q28 94 8 62z', '#FFB347') + p('M42 38q12 22 0 46', 'none', `stroke-width="4"`) + p('M58 52q6 6 0 12M70 56q6 6 0 12', 'none', `stroke="#F08A24" stroke-width="5"`) + eye(28, 56, 5) + p('M12 66q8 4 12 0', 'none', `stroke-width="3"`),
  fox: p('M80 100q34 0 30-40-20 4-32 26z', '#E2692B') + p('M110 60q-10 2-18 9 4 10 14 10 5-9 4-19z', SNOW) + p('M32 106q0-40 26-40t28 40z', '#E2692B') + p('M48 106q0-22 10-22t10 22z', SNOW) + p('M20 10l24 16h28l24-16 2 36Q84 74 58 80 32 74 18 46z', '#E2692B') + p('M18 46q18 0 28 12l12 22Q32 74 18 46zM98 46q-18 0-28 12L58 80q26-6 40-34z', SNOW, `stroke-width="3"`) + eye(42, 44, 4.5) + eye(74, 44, 4.5) + e(58, 76, 7, 5, INK),
  fan: p('M60 70v24', 'none', `stroke-width="12"`) + p('M36 108q0-14 24-14t24 14z', TEAL) + c(60, 46, 38, '#E3F1EE') + [0, 120, 240].map((r) => `<path d="M60 46q-16-12-8-28 20-2 20 14-2 10-12 14z" fill="#58B5D6" transform="rotate(${r} 60 46)"/>`).join('') + c(60, 46, 7, GOLD) + c(60, 46, 38),
  egg: p('M60 10q32 26 32 60 0 38-32 38T28 70q0-34 32-60z', '#F8E3C4') + p('M46 34q-8 12-9 26', 'none', `stroke="${SNOW}" stroke-width="7"`),
  elephant: p('M46 82v22h16V84M84 82v22h16V74', '#8FA3AE') + p('M108 62q8 10 4 22', 'none') + p('M38 44q30-22 60-6 16 10 12 48H46z', STEEL) + p('M8 34Q10 12 36 12t28 28q0 22-24 26-10 2-13-4-3 14 0 22 2 8-6 10-10 2-11-16-1-24-2-44z', STEEL) + p('M40 26q28-8 28 16T46 68Q34 56 40 26z', '#C8D5DB') + eye(24, 36, 4) + p('M28 60q4 8 12 8', 'none', `stroke="${SNOW}" stroke-width="5"`),
  envelope: p('M8 28h104v66H8z', '#F4E3B2') + p('M8 94l38-36M112 94L74 58', 'none', `stroke-width="4"`) + p('M8 28l52 42 52-42z', SNOW) + c(60, 66, 9, BERRY),
  leaf: p('M34 88L14 108', 'none', `stroke-width="7"`) + p('M106 12q8 60-28 78-26 10-46-2-12-20-2-44Q48 10 106 12z', GRASS) + p('M96 24L34 88M56 66l-4-26M56 66l28 4M74 47l-2-20M74 47l22 2', 'none', `stroke="${LEAF}" stroke-width="4"`),
  lion: p('M92 100q20-4 14-26', 'none', `stroke-width="5"`) + c(106, 70, 6, BARK) + p('M34 106q-2-30 26-30t30 30z', '#F2C15B') + Array.from({ length: 11 }, (_, i) => `<circle cx="60" cy="14" r="13" fill="#B8642A" transform="rotate(${i * 32.7} 60 48)"/>`).join('') + c(60, 48, 34, '#B8642A', bare) + c(60, 48, 26, '#F2C15B') + eye(50, 44, 4) + eye(70, 44, 4) + p('M55 53h10l-5 6z', INK) + p('M60 59q-5 7-11 2M60 59q5 7 11 2', 'none', `stroke-width="3"`),
  log: p('M66 34l10-20 12 4-6 20', BARK) + p('M28 38h68q14 6 14 26T96 90H28z', BARK) + p('M50 52h32M62 66h36M50 80h28', 'none', `stroke="#5B3524" stroke-width="4"`) + e(28, 64, 18, 26, '#E8C08C') + e(28, 64, 10, 16, 'none', `stroke="${BARK}" stroke-width="3"`) + e(28, 64, 3, 6, BARK, bare),
  hen: p('M52 94v14h-8M66 94v14h-8', 'none', `stroke="#E77A2F" stroke-width="5"`) + p('M24 58q20 6 34-2l24 4 26-26q8 60-40 62-42 0-44-38z', '#C9693A') + p('M56 66q8 20 30 10', 'none') + p('M22 14q4-8 10-2 6-8 10 0 8-2 6 8H24z', BERRY) + c(36, 38, 20, '#C9693A') + p('M16 38l-12 6 14 5z', GOLD) + p('M18 50q-4 12 4 14 6-4 2-13z', BERRY) + eye(32, 35, 4),
  house: p('M78 30V12h14v28', BARK) + p('M20 54h80v52H20z', '#F4E3B2') + p('M8 58L60 14l52 44z', BERRY) + p('M50 106V76h22v30z', TEAL) + c(67, 92, 2, GOLD, bare) + p('M28 68h14v14H28zM80 68h14v14H80z', '#8FCBD8', `stroke-width="4"`),
  ring: c(60, 74, 31, 'none', `stroke-width="17"`) + c(60, 74, 31, 'none', `stroke="${GOLD}" stroke-width="8"`) + p('M38 20l8-12h28l8 12-22 26z', '#8FCBD8') + p('M38 20h44M52 20l8 24 8-24', 'none', `stroke-width="3"`),
  rocket: p('M48 88q-6 14 12 26 18-12 12-26z', GOLD) + p('M42 56L22 78v20l22-14zM78 56l20 22v20L76 84z', BERRY) + p('M60 4q24 24 20 84H40Q36 28 60 4z', SNOW) + p('M60 4q12 12 17 30H43q5-18 17-30z', BERRY) + c(60, 52, 10, '#58B5D6'),
  rainbow: p('M8 92a52 52 0 0 1 104 0H88a28 28 0 0 0-56 0z', BERRY) + p('M18 92a42 42 0 0 1 84 0', 'none', `stroke="${GOLD}" stroke-width="7" stroke-linecap="butt"`) + p('M25 92a35 35 0 0 1 70 0', 'none', `stroke="${GRASS}" stroke-width="7" stroke-linecap="butt"`) + p('M30 92a30 30 0 0 1 60 0', 'none', `stroke="#58B5D6" stroke-width="4" stroke-linecap="butt"`) + p('M4 100q-2-12 10-13 4-8 14-5 12 0 12 12 0 8-8 8H12q-7 0-8-2zM80 100q-2-12 10-13 4-8 14-5 12 0 12 12 0 8-8 8H88q-7 0-8-2z', SNOW),
  jam: p('M26 38h68l4 12v46q0 12-12 12H34q-12 0-12-12V50z', BERRY) + p('M32 60h56v30H32z', SNOW) + p('M60 84q-12-8-8-14 5-4 8 1 3-5 8-1 4 6-8 14z', BERRY, `stroke-width="3"`) + p('M24 16h72v16q-8 8-14 0-8 8-15 0-7 8-14 0-8 8-15 0-7 8-14 0z', GOLD),
  jug: p('M80 40h12q16 0 16 20t-26 28', 'none', `stroke-width="13"`) + p('M80 40h12q16 0 16 20t-26 28', 'none', `stroke="#DCEBEE" stroke-width="5"`) + p('M14 14l14 6h54v20q-2 12 4 24 8 28-6 44H28Q14 92 22 64q6-14 4-26z', '#DCEBEE') + p('M23 62h62q8 28-7 44H30Q16 90 23 62z', '#F08A24', `stroke-width="3"`),
  jet: p('M92 50l14-28h8l-6 40z', BERRY) + p('M6 64q10-18 34-18h56q14 2 16 14-4 12-20 14H34Q12 74 6 64z', SNOW) + p('M12 57q8-9 20-11l4 11z', '#58B5D6') + p('M50 62l24 40h14L78 62z', BERRY) + p('M58 46l16-22h12l-8 22z', BERRY) + p('M46 56h.1M58 56h.1M70 56h.1M82 56h.1', 'none', `stroke-width="7"`),
  volcano: p('M44 40Q32 20 46 14q4-10 16-6 14-4 16 8 12 8 0 24z', STEEL) + p('M42 42L8 104h104L78 42q-18 10-36 0z', BARK) + p('M42 42q18-10 36 0l12 22q-6 10-10-2-6 26-14 2-6 14-12-2-6 24-10 2-6 6-12-2z', '#F0642A') + e(60, 42, 18, 6, GOLD),
  yoyo: p('M66 48q20-16 14-40', 'none', `stroke-width="4"`) + c(80, 10, 7, 'none', `stroke-width="4"`) + c(54, 72, 36, BERRY) + c(54, 72, 23, GOLD) + c(54, 72, 9, SNOW),
  yak: p('M34 90v16h10V90M80 90v16h10V90', INK) + p('M42 38q50-14 64 14 6 24-2 48l-10-8-8 10-10-10-10 10-10-10-10 10-12-12z', BARK) + p('M20 26Q4 24 6 6q8 12 20 10M50 26q16-2 14-20-8 12-20 10', '#F4E3B2') + p('M16 30q20-20 40 0l-4 32q-6 14-16 14T20 62z', '#5B3524') + p('M22 18q14-10 28 2l-4 22-6-8-6 10-6-10-6 6z', BARK) + e(36, 64, 12, 9, PEACH) + c(32, 63, 1.6, INK) + c(40, 63, 1.6, INK) + eye(25, 47, 3.5) + eye(47, 47, 3.5),
  web: p('M60 6v108M6 60h108M22 22l76 76M98 22L22 98', 'none', `stroke-width="4"`) + p('M60 40l14 6 6 14-6 14-14 6-14-6-6-14 6-14zM60 22l27 11 11 27-11 27-27 11-27-11-11-27 11-27z', 'none', `stroke="#6E93A0" stroke-width="4"`) + p('M70 78l-12-4M70 88l-12 2M92 78l12-4M92 88l12 2', 'none', `stroke-width="3"`) + c(81, 83, 13, INK) + c(77, 81, 3, SNOW, bare) + c(86, 81, 3, SNOW, bare),
  worm: p('M20 96q0-26 16-26t18 16 18 14 16-20V42', 'none', `stroke-width="27"`) + p('M20 96q0-26 16-26t18 16 18 14 16-20V42', 'none', `stroke="#EE9BA0" stroke-width="18"`) + p('M27 74l8 8M50 78l-10 6M62 104l5-10M80 90l10 6M79 66h18', 'none', `stroke="#C96A78" stroke-width="4"`) + eye(83, 38, 3.6) + eye(95, 38, 3.6) + p('M83 48q6 5 12 0', 'none', `stroke-width="3"`),
  zebra: p('M42 78v28h10V82M84 78v28h10V76', SNOW) + p('M106 60q8 8 4 24', 'none', `stroke-width="6"`) + p('M44 50q34-8 60 2 6 18-4 32H46z', SNOW) + p('M62 48l-4 34M76 47l-2 36M91 49l2 34', 'none', `stroke-width="7"`) + p('M30 14q14-4 22 10l8 40H42L32 40z', SNOW) + p('M36 10q20 2 24 38', 'none', `stroke-width="8"`) + p('M44 32l12-6M46 46l13-5M48 58l12-4', 'none', `stroke-width="5"`) + p('M30 14l2-10 9 8M34 22q8 10 4 22L18 60Q6 62 8 50z', SNOW) + p('M18 60Q6 62 8 50l5-6 11 12z', INK) + eye(29, 32, 3.5),
  zip: p('M24 6h30v52l6 10 6-10V6h30v106H24z', TEAL) + p('M54 6v52l6 10 6-10V6', '#17606A') + p('M50 12h9M50 24h9M50 36h9M50 48h9M61 18h9M61 30h9M61 42h9M61 54h9M55 82h10M55 92h10M55 102h10', 'none', `stroke="${GOLD}" stroke-width="5"`) + p('M52 58h16l-2 14H54z', STEEL) + p('M56 72h8l3 20H53z', STEEL),
  ship: p('M60 14v52', 'none', `stroke-width="6"`) + p('M56 18v42H18Q46 44 56 18zM64 22v38h36Q76 46 64 22z', SNOW) + p('M60 14V4l16 5-16 6', BERRY) + p('M8 66h104q-4 26-20 34H28Q12 92 8 66z', BARK) + p('M12 78h96', 'none', `stroke="${GOLD}" stroke-width="5"`) + p('M4 106q10-10 19 0t19 0 18 0 19 0 18 0 19 0', 'none', `stroke="#58B5D6" stroke-width="7"`),
  shoe: p('M12 36q10 6 24 2l12-8q8 20 28 28l24 6q12 4 12 20v8H12q-6-28 0-56z', BERRY) + p('M8 90h106v6q0 8-8 8H16q-8 0-8-8z', SNOW) + p('M46 48l14-10M56 58l13-11M68 65l11-12', 'none', `stroke="${SNOW}" stroke-width="5"`) + p('M12 60q14 4 18 28', 'none', `stroke-width="4"`),
  shell: p('M44 92h32l6 14H38z', '#E58BB3') + p('M60 98Q8 84 10 50q4-10 14-10 2-14 16-16 8-12 20-12t20 12q14 2 16 16 10 0 14 10 2 34-50 48z', PEACH) + p('M60 98V14M60 98L38 26M60 98l22-72M60 98L20 44M60 98l40-54', 'none', `stroke="#D9808A" stroke-width="4"`),
  thumb: p('M10 60h20v46H10z', TEAL) + p('M30 62q18-10 20-28-2-26 12-26 16 0 12 34h26q12 2 10 13 6 6 2 14 4 8-3 13 2 12-9 14 0 10-12 10H50q-12 0-20-6z', PEACH) + p('M84 55h22M84 69h24M84 83h20', 'none', `stroke-width="4"`) + p('M56 14q6-6 12 0l-1 10H56z', SNOW, `stroke-width="3"`),
  three: `<text x="60" y="78" text-anchor="middle" font-size="92" font-weight="700" fill="${BERRY}" stroke-width="10" paint-order="stroke">3</text>` + c(30, 100, 9, GOLD) + c(60, 100, 9, GOLD) + c(90, 100, 9, GOLD),
  cheese: p('M8 60L84 24q24 10 28 36z', '#FFE28A') + p('M8 60h104v40H8z', GOLD) + p('M30 60q0 12 12 12t12-12z', '#D9901C') + c(76, 82, 9, '#D9901C') + c(26, 86, 6, '#D9901C') + c(98, 74, 4, '#D9901C') + c(78, 45, 5, '#E8BE4A', `stroke-width="3"`),
  chick: p('M50 92v14h-9M70 92v14h9', 'none', `stroke="#E77A2F" stroke-width="5"`) + p('M58 16q-2-8-8-10M62 16q2-8 8-10', 'none', `stroke-width="4"`) + c(60, 56, 41, '#FFD94F') + p('M20 58q-12 6-14 16 14 4 24-4zM100 58q12 6 14 16-14 4-24-4z', '#F2BE2C') + eye(46, 46, 5) + eye(74, 46, 5) + p('M50 56h20L60 69z', '#E77A2F'),
  chips: [[28, 24, -8], [42, 12, -3], [56, 20, 2], [70, 8, 3], [82, 22, 9]].map(([x, y, r]) => `<rect x="${x}" y="${y}" width="13" height="56" fill="#FFD45E" transform="rotate(${r} ${x + 6} ${y + 50})"/>`).join('') + p('M22 48q38 16 76 0l-8 60H30z', BERRY) + p('M42 56l3 52M60 58v50M78 56l-3 52', 'none', `stroke="${SNOW}" stroke-width="6"`),
  queen: p('M18 110q4-28 42-28t42 28z', '#8E63B0') + p('M22 100q-8-68 38-68t38 68q-10 4-16-6H38q-6 10-16 6z', BARK) + p('M34 60q0-24 26-24t26 24q0 34-26 34T34 60z', PEACH) + p('M34 58q20-4 28-20 6 16 24 20-2-28-26-28T34 58z', BARK) + eye(50, 64, 4) + eye(70, 64, 4) + p('M52 77q8 7 16 0', 'none', `stroke-width="4"`) + p('M34 36l-6-24 16 10L60 4l16 18 16-10-6 24q-26-8-52 0z', GOLD) + c(60, 24, 4, BERRY, bare) + p('M46 92q14 8 28 0', 'none', `stroke="${SNOW}" stroke-width="5" stroke-dasharray=".1 8"`),
  quilt: p('M12 14h96v92H12z', SNOW) + [[12, 14, BERRY], [44, 14, GOLD], [76, 14, TEAL], [12, 45, '#58B5D6'], [44, 45, PEACH], [76, 45, BERRY], [12, 76, GOLD], [44, 76, TEAL], [76, 76, GRASS]].map(([x, y, f]) => `<rect x="${x}" y="${y}" width="32" height="30.5" fill="${f}"/>`).join('') + [[28, 60], [60, 29], [92, 91]].map(([x, y]) => c(x, y, 5, SNOW, bare)).join('') + p('M52 60h16M60 52v16', 'none', `stroke="${SNOW}" stroke-width="5"`),
  six: `<text x="60" y="72" text-anchor="middle" font-size="84" font-weight="700" fill="${TEAL}" stroke-width="10" paint-order="stroke">6</text>` + [36, 60, 84].map((x) => c(x, 86, 7, GOLD) + c(x, 106, 7, GOLD)).join(''),
  sink: p('M50 52V24q0-14 14-14t14 14v6', 'none', `stroke-width="15"`) + p('M50 52V24q0-14 14-14t14 14v6', 'none', `stroke="${STEEL}" stroke-width="7"`) + p('M78 38q-7 10 0 14 7-4 0-14z', '#58B5D6', `stroke-width="3"`) + p('M46 82h28v26H46z', '#DCE6EA') + p('M8 56h104q0 32-28 32H36Q8 88 8 56z', SNOW) + p('M8 56h104v8H9z', '#DCE6EA') + p('M26 48h12v8H26z', BERRY),
  moth: p('M54 28Q46 12 34 14M66 28q8-16 20-14', 'none', `stroke-width="4"`) + p('M56 46Q30 18 8 30q0 34 46 38zM64 46q26-28 48-16 0 34-46 38z', '#C9B8A0') + p('M54 64q-34 6-30 30 20 10 34-18zM66 64q34 6 30 30-20 10-34-18z', '#E3D6C2') + c(28, 44, 7, BARK) + c(92, 44, 7, BARK) + p('M52 42q8-6 16 0l-2 48q-6 10-12 0z', '#8A6B52') + p('M54 60h12M54 72h12', 'none', `stroke-width="3"`) + c(60, 34, 11, '#8A6B52') + eye(56, 33, 2.6) + eye(64, 33, 2.6),
  pen: `<g transform="rotate(38 60 60)">${p('M48 24h24v62H48z', '#2C3E93')}${p('M48 86h24L60 110z', STEEL)}${p('M57 104h6l-3 8z', INK)}${p('M50 4h20v20H50z', GOLD)}${p('M70 10h8v34', 'none')}</g>` + p('M8 110q6-10 12 0t12 0', 'none', `stroke="#2C3E93"`),
};
export const picture = (id) => `<svg class="pic" viewBox="0 0 120 120" aria-hidden="true"><g ${line()}>${PICS[id]}</g></svg>`;

const flower = (x, y, r = 9, petal = BERRY) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map((a) => `<circle cx="0" cy="${-r}" r="${r * .72}" fill="${petal}" transform="rotate(${a})"/>`).join('')}<circle r="${r * .6}" fill="${GOLD}"/></g>`;
export { flower };

// Things Pip can wear. Each is drawn in the same space as she is.
const WEAR = {
  blanket: p('M66 176q52-22 98 4l-2 58q-46 16-98-2z', TEAL) + [[92, 200], [128, 196], [110, 222], [146, 218]].map(([x, y]) => p(`M${x} ${y - 9}l3 6 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z`, GOLD, bare)).join('') + p('M64 236l-4 9M80 240l-2 9M97 243l0 9M114 244l1 9M131 244l2 9M148 242l3 8', 'none', `stroke="${GOLD}" stroke-width="4"`),
  scarf: p('M150 154q32 24 70 14l3 17q-40 14-78-12z', GOLD) + p('M160 172l-10 50 21 5 8-44z', GOLD) + p('M157 190l19 4M153 207l20 4', 'none', `stroke="${BERRY}" stroke-width="6"`),
  boots: [[78, 262], [112, 266], [154, 266], [186, 262]].map(([x, y]) => p(`M${x - 13} ${y}h27v24h6q7 3 7 14h-40z`, BERRY) + p(`M${x - 13} ${y + 7}h27`, 'none', `stroke="${SNOW}" stroke-width="4"`)).join(''),
  hat: p('M156 82q0-46 44-48 40 0 46 36-44-10-90 12z', TEAL) + p('M150 84q46-26 100-14l2 17q-52-10-98 14z', GOLD) + c(176, 34, 14, SNOW),
  crown: p('M156 84q38-28 92-14', 'none', `stroke="${LEAF}" stroke-width="8"`) + `<g ${bare}>${flower(162, 80, 9, SNOW)}${flower(184, 68, 9, BERRY)}${flower(208, 62, 9, SNOW)}${flower(231, 65, 9, BERRY)}</g>`,
};
export const wearable = (id) => {
  const box = { scarf: '138 144 96 90', hat: '140 12 122 100', boots: '56 252 160 56', crown: '140 38 114 60', blanket: '50 158 124 100' }[id];
  return `<svg class="pic" viewBox="${box}" aria-hidden="true"><g ${line()}>${id === 'boots' ? WEAR.boots : WEAR[id]}</g></svg>`;
};

// A painted character. The talking mouth is laid over the first picture and shown while the voice is on.
// lids: where to draw closed eyes for a blink, as [x, y, size, fur colour].
const painted = (name, wide, [x, y, w, h], lids, clothes = '', lash = INK) => `<svg class="who ${name}" viewBox="0 0 ${wide} 1000" aria-hidden="true">
  <ellipse cx="${wide * .5}" cy="955" rx="${wide * .47}" ry="42" fill="#6F6A9C" opacity=".28"/><g class="body">
  <image href="pictures/${name}.webp" width="${wide}" height="1000"/><image class="mouth" href="pictures/${name}-talk.webp" x="${x}" y="${y}" width="${w}" height="${h}"/>
  <g class="lids">${lids.map(([a, b, r, fur]) => e(a, b, r * .95, r, fur) + p(`M${a - r} ${b + r * .3}q${r} ${r * .8} ${r * 2} 0`, 'none', `stroke="${lash}" stroke-width="7" stroke-linecap="round"`)).join('')}</g>${clothes}</g></svg>`;
const HORN = 'M738 0L753 6 754 24 722 160 712 158 668 121z';
const boot = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${p('M-58-124h112v88h8q20 10 20 40H-58z', BERRY) + p('M-58-102h112', 'none', `stroke="${SNOW}" stroke-width="14"`)}</g>`;
// Where each thing sits on the painted Pip.
const ON_PIP = {
  boots: () => `<g ${line(8)}>${boot(351, 922, .84)}${boot(201, 944, .95)}${boot(634, 970, .98)}${boot(484, 994)}</g>`,
  blanket: () => `<g transform="translate(-12 -122) scale(2.65)" ${line(3)}>${WEAR.blanket}</g>`,
  scarf: () => `<g transform="translate(60 42) scale(3.02 2.95)" ${line(2.8)}>${WEAR.scarf}</g>`,
  hat: () => `<g transform="translate(78 -94) rotate(4 640 90) scale(2.85)" ${line(3)}>${WEAR.hat}</g>`,
  crown: () => `<g transform="translate(-10 -92) scale(3.3)" ${line(2.6)}>${WEAR.crown}</g>`,
};
export const pip = (wear = []) => painted('pip', 874, [603, 342.6, 220.2, 207.3], [[609, 262, 31, '#EFE6DA'], [780, 260, 23, '#EFE6DA']],
  ['boots', 'blanket', 'scarf', 'hat', 'crown'].filter((id) => wear.includes(id)).map((id) => ON_PIP[id]()).join('')
  + (wear.includes('hat') || wear.includes('crown') ? `<clipPath id="horn"><path d="${HORN}"/></clipPath><image href="pictures/pip.webp" width="874" height="1000" clip-path="url(#horn)"/>` : ''));
export const nat = () => painted('nat', 539, [280.2, 409, 190.7, 135.7], [[294, 359, 34, '#C0935F'], [429, 351, 21, '#C0935F']]);
export const tip = () => painted('tip', 961, [132, 298.8, 257.6, 193.2], [[182, 207, 28, '#2B2523'], [345, 221, 30, '#2B2523']], '', '#A8968A');

export const star = () => `<svg class="star" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4l6 13 14 2-10 10 2 14-12-7-12 7 2-14L4 19l14-2z" fill="${GOLD}" ${line(3.5)}/></svg>`;
export const icon = {
  play: `<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M20 12l28 18-28 18z" fill="${INK}" ${line(6)}/></svg>`,
  home: `<svg viewBox="0 0 60 60" aria-hidden="true"><g ${line(5)}>${p('M14 30v20h32V30', SNOW)}${p('M8 32L30 12l22 20', BERRY)}${p('M26 50V38h8v12', TEAL)}</g></svg>`,
  book: `<svg viewBox="0 0 60 60" aria-hidden="true"><g ${line(4)}>${p('M10 10h34q6 0 6 6v34H16q-6 0-6-6z', TEAL)}${p('M10 44q0-6 6-6h34', SNOW)}</g><g transform="translate(31 24) scale(.9)">${flower(0, 0, 7, GOLD)}</g></svg>`,
  left: `<svg viewBox="0 0 60 60" aria-hidden="true">${p('M36 14L18 30l18 16', 'none', line(9))}</svg>`,
  right: `<svg viewBox="0 0 60 60" aria-hidden="true">${p('M24 14l18 16-18 16', 'none', line(9))}</svg>`,
  ear: `<svg viewBox="0 0 60 60" aria-hidden="true"><g ${line(5)}>${p('M8 24h10l14-12v36L18 36H8z', GOLD)}${p('M40 22q6 8 0 16M47 15q11 15 0 30')}</g></svg>`,
};

export const sledge = () => `<svg viewBox="0 -44 160 152" aria-hidden="true"><g ${line(6)}>${p('M14 96h118q18 0 18-22', 'none', 'stroke-width="9"')}${p('M38 94V74M112 94V74')}${p('M16 60h116v14H16z', BERRY)}</g><g transform="translate(44 -42) scale(.107)">${nat().replace(/<svg[^>]*>|<\/svg>|<ellipse[^>]*opacity[^>]*>/g, '')}</g></svg>`;

export const backdrop = () => '<div class="backdrop"></div>';

// One letter's bed in the garden: a heap of snow, or grass with the letter growing in it.
const heap = p('M14 96q-6-30 26-36 14-30 46-24 34-14 56 16 38 0 34 44z', SNOW, `stroke="${INK}" stroke-width="5" stroke-linejoin="round"`) + p('M44 78q14-8 28 0M102 64q16-8 30 4', 'none', `stroke="${SHADE}" stroke-width="6" stroke-linecap="round"`);
export const bed = (letter, awake) => `<svg viewBox="0 0 190 150" aria-hidden="true">${awake
  ? p('M8 112q-2-24 34-28 50-14 104 0 38 4 36 28-6 28-88 30-80-2-86-30z', GRASS, line(5)) + p('M30 116l5-12 5 12M70 128l5-12 5 12M112 128l5-12 5 12M150 116l5-12 5 12', 'none', `stroke="${LEAF}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"`)
    + `<text x="95" y="108" text-anchor="middle" font-size="${letter.length > 1 ? 92 : 118}" font-weight="700" fill="${SNOW}" ${line(12)} paint-order="stroke">${letter}</text>`
    + flower(24, 98, 9, BERRY) + flower(168, 98, 9, SNOW) + flower(150, 126, 7, BERRY) + flower(42, 124, 7, SNOW)
  : `<g transform="translate(0 38)">${heap}</g>`}</svg>`;

// Any letter not here cannot be taught yet.
// The order and direction a teacher shows for each letter. A single point is a dot to tap.
const LETTER_STROKES = {
  m: ['M78 104L78 230L78 152C88 92 150 92 150 152L150 230L150 152C160 92 222 92 222 152L222 230'],
  a: ['M202 124C178 88 96 98 98 168C100 238 182 236 202 190L202 104L202 230'],
  s: ['M203 128C190 92 108 92 104 134C101 178 206 160 204 201C201 240 112 236 96 204'],
  d: ['M202 124C178 88 96 98 98 168C100 238 182 236 202 190L202 52L202 230'],
  t: ['M146 56L146 192C146 226 172 234 194 218', 'M102 112L192 112'],
  i: ['M150 112L150 230', 'M150 62L150 62'],
  n: ['M102 104L102 230L102 154C118 92 202 90 202 156L202 230'],
  p: ['M104 104L104 294L104 150C122 90 206 98 206 168C206 238 126 244 104 196'],
  g: ['M202 124C178 88 96 98 98 168C100 238 182 236 202 190L202 104L202 236C202 292 132 298 104 270'],
  o: ['M196 124C168 88 96 98 96 168C96 238 204 238 204 168C204 140 200 130 196 124'],
  c: ['M200 128C172 88 98 98 98 168C98 238 172 246 202 208'],
  k: ['M106 52L106 230', 'M194 108L110 176L200 230'],
  u: ['M100 104L100 174C100 246 198 246 198 174L198 104L198 230'],
  b: ['M104 52L104 230L104 150C122 90 206 98 206 168C206 238 126 244 104 196'],
  f: ['M196 72C176 40 138 52 138 96L138 230', 'M98 118L184 118'],
  e: ['M102 164L204 164C204 82 98 82 98 168C98 240 176 250 204 204'],
  l: ['M150 52L150 230'],
  h: ['M102 52L102 230L102 154C118 92 202 90 202 156L202 230'],
  r: ['M114 104L114 230L114 160C124 110 168 94 198 112'],
  j: ['M160 112L160 246C160 292 118 298 98 272', 'M160 62L160 62'],
  v: ['M94 104L150 230L206 104'],
  y: ['M100 104L100 160C100 226 198 226 198 160L198 104L198 236C198 292 128 298 102 270'],
  w: ['M62 104L106 230L150 124L194 230L238 104'],
  z: ['M98 108L202 108L98 228L206 228'],
  x: ['M98 104L202 230', 'M202 104L98 230'],
  q: ['M202 124C178 88 96 98 98 168C100 238 182 236 202 190L202 104L202 290'],
};
// Two letters side by side, for sh, th and the others.
const along = (d, by) => d.replace(/(\d+) (\d+)/g, (_, x, y) => `${+x + by} ${y}`);
export const strokes = (l) => l.length === 1 ? LETTER_STROKES[l] : [...LETTER_STROKES[l[0]].map((d) => along(d, -10)), ...LETTER_STROKES[l[1]].map((d) => along(d, 170))];
