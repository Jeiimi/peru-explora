const USER_AGENT =
  "PeruExplora/1.0 (https://github.com/Jeiimi/peru-explora)";

const parameters = new URLSearchParams({
  action: "query",
  generator: "search",
  gsrsearch: "Machu Picchu Peru filetype:bitmap",
  gsrnamespace: "6",
  gsrlimit: "3",
  prop: "imageinfo",
  iiprop: "url|mime",
  iiurlwidth: "1200",
  format: "json",
  formatversion: "2",
});

const url =
  `https://commons.wikimedia.org/w/api.php?${parameters.toString()}`;

const response = await fetch(url, {
  headers: {
    "User-Agent": USER_AGENT,
    "Api-User-Agent": USER_AGENT,
    Accept: "application/json",
    "Accept-Language": "es,en;q=0.8",
  },
});

console.log("Estado:", response.status);
console.log(await response.text());