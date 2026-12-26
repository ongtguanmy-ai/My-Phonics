// All the pictures, drawn in code so they stay sharp and work offline.
const INK = '#14323A', SNOW = '#FBFDFC', SHADE = '#CFE0E1', BERRY = '#C92F54', GOLD = '#F6B32E', GRASS = '#6DAA3B', LEAF = '#3F7A34', BARK = '#7B4B32', TAN = '#C98F5F', PEACH = '#F3B7A0', STEEL = '#A9BCC4', TEAL = '#1D6F78';
const line = (w = 5) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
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

// Pip the unicorn: small, stocky and shaggy, like a Shetland pony in winter.
export const pip = (wear = []) => `<svg class="who pip" viewBox="20 0 260 312" aria-hidden="true"><g ${line(6)}>
  <g class="tail">${p('M66 190q-34-8-40 34-3 30 12 44 2-16 12-24-2 20 8 26 2-40 26-52z', BERRY)}</g>
  ${[[78, 0], [186, 0]].map(([x]) => p(`M${x - 15} 220h30v58h-30z`, SHADE)).join('')}
  ${p('M58 212q-4-46 46-46h74q34 6 30 48-4 40-74 40T58 212z', SNOW)}
  ${[[112], [154]].map(([x]) => p(`M${x - 16} 226h32v56h-32z`, SNOW)).join('')}
  ${[[78, 276], [112, 280], [154, 280], [186, 276]].map(([x, y]) => p(`M${x - 17} ${y}q-6-14 4-20h26q10 6 4 20z`, SNOW) + p(`M${x - 17} ${y}h34l4 18h-42z`, GOLD)).join('')}
  ${wear.includes('boots') ? WEAR.boots : ''}
  ${wear.includes('blanket') ? WEAR.blanket : ''}
  ${p('M148 196q-10-50 10-80l56 40q0 30-20 44z', SNOW, bare)}${p('M215 148q0 28-7 56')}
  <g class="head">
  ${p('M158 86l-8-40 32 18z', SNOW)}${p('M161 74l-3-16 13 9z', PEACH, bare)}
  ${p('M150 116q-4-54 46-56 40 0 48 42l14 24q12 30-18 38-24 6-44-6-42 4-46-42z', SNOW)}
  ${p('M226 116q30-2 34 22 0 24-28 27-22 0-24-22 0-24 18-27z', PEACH)}
  ${p('M206 62l22-54 12 58q-18-10-34-4z', GOLD)}${p('M214 46l21 4M220 29l12 3', 'none', 'stroke-width="4"')}
  ${c(228, 132, 2.5, INK)}${c(247, 131, 2.5, INK)}
  <ellipse class="mouth" cx="236" cy="149" rx="9" ry="7" fill="#7C1F36"/>${p('M222 147q14 8 28-2', 'none', 'class="lips"')}
  <g class="eyes">${eye(196, 112, 9)}${eye(237, 104, 8)}</g>
  ${c(188, 134, 8, '#F7CDBD', bare)}
  ${p('M206 58q-52-12-58 30-20 14-14 42-14 16-4 40 14-2 20-14 4 16 18 20-4-22 6-34-4-20 8-32 16-2 22-20 6 12 22 12-8-14-2-24 8 10 22 8-18-22-40-28z', BERRY)}
  ${p('M160 92q-14 18-8 40M150 140q-6 10-4 18M184 72q-6 8-6 16', 'none', `stroke="#8F1C3A" stroke-width="4"`)}
  ${wear.includes('hat') ? WEAR.hat + p('M212 46l16-38 9 40', GOLD) : ''}${wear.includes('crown') ? WEAR.crown : ''}
  </g>${wear.includes('scarf') ? WEAR.scarf : ''}</g></svg>`;

// Nat the bunny.
export const nat = () => `<svg class="who nat" viewBox="20 0 220 270" aria-hidden="true"><g ${line(6)}>
  <g class="ears">${p('M92 100Q58 44 74 14q14-14 26 6 14 34 16 74z', TAN)}${p('M96 88Q74 48 82 26q8-4 14 12 8 24 10 48z', PEACH, bare)}
  ${p('M146 94q4-52 34-78 20-6 18 18-8 40-28 68z', TAN)}${p('M156 90q6-36 26-58 8 0 4 14-8 26-20 46z', PEACH, bare)}</g>
  ${p('M66 262q-22-88 64-92 88 4 64 92z', TAN)}${p('M96 262q-12-60 34-62 48 2 34 62z', '#EBCFAF')}
  ${e(78, 254, 28, 13, TAN)}${e(182, 254, 28, 13, TAN)}
  ${p('M62 142q0-58 68-58t68 58q-4 50-68 50T62 142z', TAN)}
  ${e(130, 162, 33, 24, '#EBCFAF', bare)}
  <g class="eyes">${eye(98, 128, 9)}${eye(162, 128, 9)}</g>
  <g class="mouth"><path d="M112 160q18-6 36 0 2 26-18 26t-18-26z" fill="#7C1F36"/><path d="M123 160h14v9h-14z" fill="${SNOW}" stroke-width="3"/></g>
  <g class="lips">${p('M130 156q-8 12-20 6M130 156q8 12 20 6')}${p('M124 160h12v10h-12z', SNOW, 'stroke-width="4"')}</g>
  ${p('M121 146h18l-9 9z', BERRY)}
  ${p('M88 158l-34-4M88 166l-32 8M172 158l34-4M172 166l32 8', 'none', 'stroke-width="3"')}</g></svg>`;

// Tip, the snow rescue puppy.
export const tip = () => `<svg class="who tip" viewBox="10 10 240 260" aria-hidden="true"><g ${line(6)}>
  <g class="tail">${p('M196 236q46-4 40-52-24 2-46 30z', INK)}${p('M236 184q-12 2-24 12 14 4 22 12 4-10 2-24z', SNOW)}</g>
  ${p('M72 264q-16-88 58-92 78 4 62 92z', SNOW)}${p('M72 264q-14-76 34-90 6 50-6 90z', INK)}
  ${p('M82 196q48 26 98 0l4 26q-54 24-106 0z', '#E77A2F')}${c(131, 218, 15, GOLD)}${p('M131 209v18M122 218h18', 'none', 'stroke-width="4"')}
  ${p('M96 238q-4 26 0 28h26q4-22-2-30M142 236q-6 20-2 30h26q6-12 0-28', SNOW)}
  ${p('M58 116q-2-66 72-66t72 66q-6 66-72 66t-72-66z', SNOW)}
  ${p('M58 116q-2-66 62-66 4 40-14 62-6 34-30 44-16-14-18-40zM202 116q2-66-62-66-4 40 14 62 6 34 30 44 16-14 18-40z', INK)}
  ${p('M70 74Q34 70 28 34q34-20 66 20zM190 74q36-4 42-40-34-20-66 20z', INK)}
  <g class="eyes">${c(96, 112, 14, SNOW, bare)}${c(164, 112, 14, SNOW, bare)}${eye(98, 113, 9)}${eye(162, 113, 9)}</g>
  <path class="mouth" d="M108 146q22 10 44 0 0 30-22 30t-22-30z" fill="#7C1F36"/>
  ${p('M108 146q12 10 22 0 10 10 22 0', 'none', 'class="lips"')}${e(130, 134, 13, 10, INK)}</g></svg>`;

export const star = () => `<svg class="star" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4l6 13 14 2-10 10 2 14-12-7-12 7 2-14L4 19l14-2z" fill="${GOLD}" ${line(3.5)}/></svg>`;
export const icon = {
  play: `<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M20 12l28 18-28 18z" fill="${INK}" ${line(6)}/></svg>`,
  home: `<svg viewBox="0 0 60 60" aria-hidden="true"><g ${line(5)}>${p('M14 30v20h32V30', SNOW)}${p('M8 32L30 12l22 20', BERRY)}${p('M26 50V38h8v12', TEAL)}</g></svg>`,
  book: `<svg viewBox="0 0 60 60" aria-hidden="true"><g ${line(4)}>${p('M10 10h34q6 0 6 6v34H16q-6 0-6-6z', TEAL)}${p('M10 44q0-6 6-6h34', SNOW)}</g><g transform="translate(31 24) scale(.9)">${flower(0, 0, 7, GOLD)}</g></svg>`,
  ear: `<svg viewBox="0 0 60 60" aria-hidden="true"><g ${line(5)}>${p('M8 24h10l14-12v36L18 36H8z', GOLD)}${p('M40 22q6 8 0 16M47 15q11 15 0 30')}</g></svg>`,
};

export const sledge = () => `<svg viewBox="0 -34 160 142" aria-hidden="true"><g ${line(6)}>${p('M14 96h118q18 0 18-22', 'none', 'stroke-width="9"')}${p('M38 94V74M112 94V74')}${p('M16 60h116v14H16z', BERRY)}</g><g transform="translate(18 -32) scale(.36)">${nat().replace(/<svg[^>]*>|<\/svg>/g, '')}</g></svg>`;

const rowan = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${p('M0 0q-4-60 0-120M0-60q-26-14-34-44M0-76q26-10 36-46M-14-76q-20 0-30-12M14-88q18 2 30-6', 'none', `stroke="${INK}" stroke-width="9" stroke-linecap="round"`)}${[[-36, -108], [-46, -92], [0, -126], [38, -126], [46, -98], [-16, -96], [20, -106]].map(([a, b]) => `<g fill="${BERRY}">${c(a - 7, b, 7, BERRY)}${c(a + 7, b, 7, BERRY)}${c(a, b + 9, 7, BERRY)}</g>`).join('')}${p('M-44-112q8-12 18-4M30-134q10-10 20 0M-8-134q8-10 18 0', 'none', `stroke="${SNOW}" stroke-width="8" stroke-linecap="round"`)}</g>`;
const flakes = Array.from({ length: 34 }, (_, i) => c((i * 379) % 1200, 75 + (i * 211) % 255, 3 + (i % 3) * 1.7, SNOW)).join('');
// The far view. Everything important stays in the middle, so tall and wide screens can crop it.
// Upright screens show the right-hand side, where the sun and trees are.
export const framing = () => (innerHeight > innerWidth ? 'xMaxYMid slice' : 'xMidYMid slice');
export const backdrop = () => `<svg class="backdrop" viewBox="0 0 1200 900" preserveAspectRatio="${framing()}" aria-hidden="true">
  <rect width="1200" height="900" y="0" fill="${TEAL}"/><circle cx="905" cy="120" r="52" fill="#FFDC73"/>${flakes}
  ${p('M0 330l130-120 90 74 150-160 170 180 120-92 150 124 140-110 250 180v300H0z', '#2F8790')}
  ${p('M370 124l46 49-28 12-20-14-24 18-22-14zM130 210l38 32-34 14-36-18zM950 226l44 32-30 14-46-20z', SNOW)}
  ${p('M0 380q200-70 420-10t420-20 360 10v540H0z', '#DDEBEB')}
  ${rowan(140, 396, 1)}${rowan(1060, 390, 1.15)}${rowan(320, 372, .55)}${rowan(860, 366, .6)}
  ${p('M0 450q300-80 620-20t580-10v480H0z', SNOW)}</svg>`;

// One letter's bed in the garden: a heap of snow, or grass with the letter growing in it.
const heap = p('M14 96q-6-30 26-36 14-30 46-24 34-14 56 16 38 0 34 44z', SNOW, `stroke="${INK}" stroke-width="5" stroke-linejoin="round"`) + p('M44 78q14-8 28 0M102 64q16-8 30 4', 'none', `stroke="${SHADE}" stroke-width="6" stroke-linecap="round"`);
export const bed = (letter, awake) => `<svg viewBox="0 0 190 150" aria-hidden="true">${awake
  ? p('M8 112q-2-24 34-28 50-14 104 0 38 4 36 28-6 28-88 30-80-2-86-30z', GRASS, line(5)) + p('M30 116l5-12 5 12M70 128l5-12 5 12M112 128l5-12 5 12M150 116l5-12 5 12', 'none', `stroke="${LEAF}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"`)
    + `<text x="95" y="108" text-anchor="middle" font-size="118" font-weight="700" fill="${SNOW}" ${line(12)} paint-order="stroke">${letter}</text>`
    + flower(24, 98, 9, BERRY) + flower(168, 98, 9, SNOW) + flower(150, 126, 7, BERRY) + flower(42, 124, 7, SNOW)
  : `<g transform="translate(0 38)">${heap}</g>`}</svg>`;

// Any letter not here cannot be taught yet.
// The order and direction a teacher shows for each letter. A single point is a dot to tap.
export const STROKES = {
  m: ['M78 104L78 230L78 152C88 92 150 92 150 152L150 230L150 152C160 92 222 92 222 152L222 230'],
  d: ['M202 124C178 88 96 98 98 168C100 238 182 236 202 190L202 52L202 230'],
  s: ['M203 128C190 92 108 92 104 134C101 178 206 160 204 201C201 240 112 236 96 204'],
  a: ['M202 124C178 88 96 98 98 168C100 238 182 236 202 190L202 104L202 230'],
  t: ['M146 56L146 192C146 226 172 234 194 218', 'M102 112L192 112'],
  p: ['M104 104L104 294L104 150C122 90 206 98 206 168C206 238 126 244 104 196'],
  i: ['M150 112L150 230', 'M150 62L150 62'],
  n: ['M102 104L102 230L102 154C118 92 202 90 202 156L202 230'],
};
