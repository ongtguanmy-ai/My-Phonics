// Makes the home-screen icons from the painted Pip:  node tools/icons.cjs
const { chromium } = require('playwright');
(async () => {
  const pip = 'data:image/webp;base64,' + require('fs').readFileSync(`${__dirname}/../pictures/pip.webp`).toString('base64');
  const b = await chromium.launch();
  for (const s of [180, 192, 512]) {
    const p = await b.newPage({ viewport: { width: s, height: s } });
    await p.setContent(`<body style="margin:0;background:#7CC4BE;overflow:hidden"><img src="${pip}" style="position:absolute;width:190%;left:-84%;top:5%">`);
    await p.waitForFunction(() => document.images[0].complete);
    await p.screenshot({ path: `${__dirname}/../icons/icon-${s}.png` });
  }
  await b.close();
})();
