// Checks public responses for stack/host leaks.
// Usage: start the site (npm run build && npm start), then: npm run test:leaks [baseUrl]
const base = process.argv[2] ?? "http://localhost:3000";
const paths = ["/", "/about", "/press", "/contact",
  "/book", "/work/next", "/robots.txt", "/does-not-exist"];

const bannedHeaders = [/^x-powered-by$/i, /^x-.*-version$/i, /^x-render-/i, /^x-vercel-/i];
const bannedServer = /(next|node|express|nginx|apache|vercel|render|netlify|\d+\.\d+)/i;
const bannedBody = [
  /<meta[^>]+name=["']generator["']/i,
  /vercel\.app/i,
  /onrender\.com/i,
  /netlify\.app/i,
  /\bat .+\.(js|ts):\d+:\d+/ // stack trace frames
];

let failures = 0;
const fail = (msg) => {
  failures += 1;
  console.error("LEAK", msg);
};

for (const path of paths) {
  const res = await fetch(base + path, { redirect: "manual" });
  for (const [name, value] of res.headers) {
    if (bannedHeaders.some((re) => re.test(name))) fail(`${path} header ${name}: ${value}`);
    if (name.toLowerCase() === "server" && bannedServer.test(value)) fail(`${path} server: ${value}`);
  }
  const body = await res.text();
  for (const re of bannedBody) if (re.test(body)) fail(`${path} body matches ${re}`);
}

// Collect client JS chunks referenced by the home page and scan them for host names.
const home = await (await fetch(base + "/")).text();
const chunks = [...home.matchAll(/src="(\/_next\/static\/[^"]+\.js)"/g)].map((m) => m[1]);
for (const chunk of chunks) {
  const js = await (await fetch(base + chunk)).text();
  for (const re of bannedBody.slice(1, 4)) if (re.test(js)) fail(`${chunk} matches ${re}`);
}

if (failures) {
  console.error(`${failures} leak(s) found`);
  process.exit(1);
}
console.log(`No leaks found across ${paths.length} pages and ${chunks.length} scripts.`);
