async function run() {
  const res = await fetch('https://itunes.apple.com/search?term=whatsapp&entity=software', { headers: { 'User-Agent': 'Mozilla/5.0' } });
  const json = await res.json();
  const app = json.results[0];
  console.log("Screenshots:", app.screenshotUrls);
  console.log("iPad:", app.ipadScreenshotUrls);
  console.log("Keys:", Object.keys(app));
}
run();
