// Draws the home-screen icons from the game's own art:  node tools/icons.cjs
const { chromium } = require('playwright');
(async () => {
  const { pip } = await import('../js/art.js');
  const b = await chromium.launch();
  for (const s of [180, 192, 512]) {
    const p = await b.newPage({ viewport: { width: s, height: s } });
    await p.setContent(`<body style="margin:0;background:#1D6F78;overflow:hidden"><style>.mouth{display:none}svg{position:absolute;width:172%;left:-74%;top:2%}</style>${pip()}`);
    await p.screenshot({ path: `${__dirname}/../icons/icon-${s}.png` });
  }
  await b.close();
})();
