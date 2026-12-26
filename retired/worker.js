// What answers afterglow.watch after 31 January 2027, with no server behind it.
// READMEs we cannot edit still carry our URLs, so every badge route keeps
// returning a whole image instead of a broken one.
//
// Runs as a Cloudflare Worker on the route afterglow.watch/*

const SAYS = "afterglow: retired, afterglow.watch shut down on 31 January 2027";
const STAR =
  "M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z";

// render_pill's output for "afterglow" and "retired", in the degraded grey.
const PILL = `<svg xmlns="http://www.w3.org/2000/svg" width="123.3" height="20" viewBox="0 0 123.3 20" role="img" aria-label="${SAYS}">
<title>${SAYS}</title>
<clipPath id="r"><rect width="123.3" height="20" rx="3" fill="#fff"/></clipPath>
<g clip-path="url(#r)">
<rect width="76.6" height="20" fill="#555555"/>
<rect x="76.6" width="46.7" height="20" fill="#9f9f9f"/>
</g>
<path transform="translate(5,4) scale(0.75)" fill="#eac54f" d="${STAR}"/>
<g text-anchor="middle" font-family="Verdana,Geneva,DejaVu Sans,sans-serif" font-size="110" text-rendering="geometricPrecision">
<text aria-hidden="true" x="458" y="150" fill="#010101" fill-opacity=".3" transform="scale(.1)" textLength="516">afterglow</text>
<text x="458" y="140" fill="#fff" transform="scale(.1)" textLength="516">afterglow</text>
<text aria-hidden="true" x="1000" y="150" fill="#ccc" fill-opacity=".3" transform="scale(.1)" textLength="367">retired</text>
<text x="1000" y="140" fill="#24292f" transform="scale(.1)" textLength="367">retired</text>
</g>
</svg>`;

// The viewBox lets the history square's 420x420 slot scale this without cropping.
const card = (dark) => {
  const [canvas, border, fg, muted] = dark
    ? ["#0d1117", "#30363d", "#e6edf3", "#8b949e"]
    : ["#ffffff", "#d0d7de", "#1f2328", "#59636e"];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="150" viewBox="0 0 420 150" role="img" aria-label="${SAYS}">
<title>${SAYS}</title>
<rect x=".5" y=".5" width="419" height="149" rx="6" fill="${canvas}" stroke="${border}"/>
<g font-family="Helvetica,Arial,sans-serif">
<text x="16" y="30" font-size="16" font-weight="600" fill="${fg}">This chart is retired</text>
<text x="16" y="54" font-size="13" fill="${muted}">afterglow.watch shut down on 31 January 2027.</text>
<text x="16" y="74" font-size="13" fill="${muted}">star-history.com draws this chart again.</text>
<line x1="16" y1="112" x2="404" y2="112" stroke="${muted}" stroke-width="1" stroke-dasharray="3,5" opacity=".6"/>
<text x="404" y="140" font-size="10.5" text-anchor="end" fill="${muted}">afterglow</text>
</g>
</svg>`;
};

const SHIELDS = JSON.stringify({
  schemaVersion: 1,
  label: "afterglow",
  message: "retired",
  color: "#9f9f9f",
  labelColor: "#555555",
});

const PAGE = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Afterglow has shut down</title>
<style>
:root { color-scheme: light dark; --canvas: #ffffff; --subtle: #f6f8fa; --border: #d0d7de; --fg: #1f2328; --accent: #0969da; }
@media (prefers-color-scheme: dark) {
  :root { --canvas: #0d1117; --subtle: #21262d; --border: #30363d; --fg: #e6edf3; --accent: #58a6ff; }
}
body { margin: 0; background: var(--canvas); color: var(--fg); font: 1rem/1.5 -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif; }
main { max-width: 52rem; margin: 0 auto; padding: 24px 16px 48px; }
h1 { font-size: 2rem; line-height: 1.2; margin: 0 0 16px; }
p { margin: 0 0 12px; }
a { color: var(--accent); }
pre { margin: 0 0 16px; padding: 12px; overflow-x: auto; background: var(--subtle); border: 1px solid var(--border); border-radius: 6px; font-size: .8125rem; }
</style>
</head>
<body>
<main>
<h1>Afterglow has shut down</h1>
<p>It read public GitHub star counts once a day from 30 July 2026 to 31 January 2027, after GitHub restricted stargazer lists. GitHub has since <a href="https://github.blog/changelog/2026-09-04-new-api-endpoint-provides-privacy-safe-star-history-data/">added star history back</a>, so it is no longer needed.</p>
<p>If a README sent you here, its badge can be removed or swapped. For the star count, shields has a badge:</p>
<pre tabindex="0"><code>[![stars](https://img.shields.io/github/stars/OWNER/REPO)](https://github.com/OWNER/REPO)</code></pre>
<p>For the chart, star-history works again:</p>
<pre tabindex="0"><code>[![Star History Chart](https://api.star-history.com/svg?repos=OWNER/REPO&amp;type=date)](https://www.star-history.com/#OWNER/REPO&amp;type=date)</code></pre>
<p>The code is <a href="https://github.com/afterglowhq/afterglow">on GitHub</a>.</p>
</main>
</body>
</html>`;

const reply = (body, type, status = 200, csp = "default-src 'none'") =>
  new Response(body, {
    status,
    headers: {
      "content-type": `${type}; charset=utf-8`,
      "cache-control": "public, max-age=86400",
      "content-security-policy": csp,
      "x-content-type-options": "nosniff",
      "referrer-policy": "no-referrer",
      "strict-transport-security": "max-age=63072000; includeSubDomains",
    },
  });

export default {
  fetch(request) {
    const { pathname, searchParams } = new URL(request.url);
    const chart = pathname === "/svg" || ["card", "history"].includes(searchParams.get("style"));
    if (pathname === "/svg" || pathname.startsWith("/badge/")) {
      const svg = chart ? card(searchParams.get("theme") === "dark") : PILL;
      return reply(svg, "image/svg+xml");
    }
    if (pathname.startsWith("/shields/")) return reply(SHIELDS, "application/json");
    // Gone, not missing: crawlers drop a 410 sooner than a 404.
    const status = pathname === "/" ? 200 : 410;
    return reply(PAGE, "text/html", status, "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'");
  },
};
