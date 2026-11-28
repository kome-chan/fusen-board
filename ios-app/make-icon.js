// Draws the 1024px app icon (a sticky note on a wall) into the Xcode asset catalog. Run once; needs Playwright.
const path = require('path');
const {chromium} = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({viewport: {width: 1024, height: 1024}});
  await p.setContent(`<body style="margin:0;width:1024px;height:1024px;background:#dfe3e6;display:grid;place-items:center">
    <div style="width:660px;height:660px;background:#fbe98a;transform:rotate(-6deg);box-shadow:0 40px 70px -30px #0007;position:relative">
      <div style="position:absolute;left:96px;top:170px;width:400px;height:40px;border-radius:20px;background:#2e2a2299"></div>
      <div style="position:absolute;left:96px;top:300px;width:300px;height:40px;border-radius:20px;background:#2e2a2266"></div>
      <div style="position:absolute;left:96px;top:430px;width:350px;height:40px;border-radius:20px;background:#2e2a2266"></div>
    </div></body>`);
  await p.screenshot({path: path.join(__dirname, 'ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png')});
  await b.close(); console.log('icon written');
})();
