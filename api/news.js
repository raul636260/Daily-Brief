const FEEDS = [
  { name: "Press Information Bureau", category: "National", url: "https://www.pib.gov.in/RssMain.aspx?ModId=6&Lang=1&Regid=1" },
  { name: "The Hindu · India", category: "National", url: "https://www.thehindu.com/news/national/feeder/default.rss" },
  { name: "The Hindu · Karnataka", category: "Karnataka", url: "https://www.thehindu.com/news/national/karnataka/feeder/default.rss" },
  { name: "The Hindu · Bengaluru", category: "Karnataka", url: "https://www.thehindu.com/news/cities/bangalore/feeder/default.rss" },
  { name: "The Hindu · World", category: "International", url: "https://www.thehindu.com/news/international/feeder/default.rss" },
  { name: "The Hindu · Economy", category: "Economy", url: "https://www.thehindu.com/business/Economy/feeder/default.rss" },
  { name: "The Hindu · Environment", category: "Environment", url: "https://www.thehindu.com/sci-tech/energy-and-environment/feeder/default.rss" },
  { name: "The Hindu · Science", category: "Science & Tech", url: "https://www.thehindu.com/sci-tech/science/feeder/default.rss" },
  { name: "The Hindu · Agriculture", category: "Agriculture", url: "https://www.thehindu.com/sci-tech/agriculture/feeder/default.rss" }
];

function decodeXml(value) {
  return String(value || "")
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, num) => String.fromCodePoint(parseInt(num, 10)))
    .replace(/&amp;/gi, "&").replace(/&lt;/gi, "<").replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"').replace(/&apos;|&#39;/gi, "'").replace(/&nbsp;/gi, " ");
}

function tagValue(block, tagNames) {
  for (const tag of tagNames) {
    const match = block.match(new RegExp("<" + tag + "(?:\\s[^>]*)?>([\\s\\S]*?)</" + tag + ">", "i"));
    if (match) return decodeXml(match[1]);
  }
  return "";
}

function plainText(value) {
  return decodeXml(value).replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ").trim();
}

function categoryFor(feedCategory, title, summary) {
  const text = (title + " " + summary).toLowerCase();
  if (/karnataka|bengaluru|bangalore|mysuru|mysore|belagavi|hubballi|dharwad|kalaburagi|vijayapura|ಮೈಸೂರು|ಬೆಂಗಳೂರು/.test(text)) return "Karnataka";
  if (/climate change|biodiversity|wildlife|forest|environment|pollution|renewable energy|carbon emission|wetland|conservation/.test(text)) return "Environment";
  if (/agriculture|farmer|farmers|crop|monsoon|irrigation|fertili[sz]er|food security|rural development/.test(text)) return "Agriculture";
  if (/inflation|reserve bank|rbi|monetary policy|repo rate|gst|fiscal|budget|trade deficit|gdp|economy|taxation|banking/.test(text)) return "Economy";
  if (/isro|space|satellite|artificial intelligence|\bai\b|semiconductor|science|technology|cyber|quantum|research/.test(text)) return "Science & Tech";
  if (/united nations|\bun\b|world bank|imf|wto|g20|brics|international|foreign policy|diplomacy|treaty|global/.test(text)) return "International";
  return feedCategory || "National";
}


function classifyExamRelevance(item) {
  const text = (item.title + " " + item.summary).toLowerCase();
  const syllabus = [];
  const reasons = [];
  let score = 0;

  const add = (points, label, reason) => {
    score += points;
    if (label && !syllabus.includes(label)) syllabus.push(label);
    if (reason && !reasons.includes(reason)) reasons.push(reason);
  };

  if (item.category === "Karnataka" || /karnataka|bengaluru|bangalore|mysuru|mysore|belagavi|hubballi|dharwad|kalaburagi|vijayapura|ಕರ್ನಾಟಕ|ಬೆಂಗಳೂರು/.test(text)) {
    add(5, "KAS · Karnataka", "Karnataka-specific development");
  }
  if (/supreme court|high court|constitutional|constitution|fundamental right|article \d+|federalism|judicial|court ruling|judgment|directive principle/.test(text)) {
    add(6, "GS-II · Polity & Constitution", "Constitutional or judicial significance");
  }
  if (/parliament|lok sabha|rajya sabha|bill |act,|legislation|ordinance|cabinet|government scheme|welfare scheme|ministry|governance|election commission|cag|finance commission|local body|panchayat|municipal/.test(text)) {
    add(4, "GS-II · Governance", "Governance, legislation or public policy");
  }
  if (item.category === "Economy" || /gdp|inflation|reserve bank|rbi|repo rate|monetary policy|fiscal|budget|tax|gst|employment|unemployment|trade deficit|exports|imports|banking|economic survey|financial inclusion/.test(text)) {
    add(4, "GS-III · Economy", "Economic policy or macroeconomic impact");
  }
  if (item.category === "Environment" || /climate|biodiversity|wildlife|forest|pollution|renewable|solar|emission|wetland|conservation|environment|national park/.test(text)) {
    add(4, "GS-III · Environment", "Environment or biodiversity relevance");
  }
  if (item.category === "Science & Tech" || /isro|space|satellite|artificial intelligence|\bai\b|semiconductor|cyber|quantum|biotechnology|vaccine|research|technology|digital public infrastructure/.test(text)) {
    add(3, "GS-III · Science & Technology", "Science, technology or innovation");
  }
  if (item.category === "Agriculture" || /agriculture|farmer|farmers|crop|irrigation|food security|fertili[sz]er|minimum support price|\bmsp\b|rural development/.test(text)) {
    add(4, "GS-III · Agriculture", "Agriculture, food security or rural livelihoods");
  }
  if (item.category === "International" || /united nations|\bun\b|world bank|imf|wto|g20|brics|foreign policy|diplomacy|treaty|international relations|bilateral|geopolit/.test(text)) {
    add(3, "GS-II · International Relations", "International relations or multilateral institutions");
  }
  if (/ethic|transparen|accountab|corruption|integrity|civil service|public service delivery/.test(text)) {
    add(2, "GS-IV · Ethics", "Public ethics or accountability");
  }
  if (/history|heritage|archaeolog|freedom struggle|historical monument|culture|classical language/.test(text)) {
    add(2, "GS-I · History & Culture", "History, culture or heritage relevance");
  }

  if (/Press Information Bureau/i.test(item.source || "")) score += 1;
  if (/The Hindu/i.test(item.source || "")) score += 1;

  const priority = score >= 9 ? "High" : score >= 5 ? "Medium" : "Standard";
  return {
    examScore: score,
    examPriority: priority,
    syllabus: syllabus.slice(0, 3),
    whyRelevant: reasons.slice(0, 2).join(" · ") || "General current-affairs awareness",
    relevance: syllabus.slice(0, 2).join(" · ") || "UPSC · KAS current affairs"
  };
}

function hash(value) {
  let h = 2166136261;
  for (let i = 0; i < value.length; i++) { h ^= value.charCodeAt(i); h = Math.imul(h, 16777619); }
  return (h >>> 0).toString(36);
}

function parseFeed(xml, feed) {
  const blocks = xml.match(/<(item|entry)(?:\s[^>]*)?>[\s\S]*?<\/(item|entry)>/gi) || [];
  const items = [];
  for (const block of blocks) {
    const title = plainText(tagValue(block, ["title"]));
    if (!title) continue;
    let link = plainText(tagValue(block, ["link"]));
    if (!link) {
      const atomLink = block.match(/<link\b[^>]*href=["']([^"']+)["'][^>]*\/?\s*>/i);
      if (atomLink) link = decodeXml(atomLink[1]);
    }
    if (!/^https?:\/\//i.test(link)) continue;
    const rawSummary = tagValue(block, ["description", "summary", "content:encoded", "content"]);
    const summary = plainText(rawSummary).slice(0, 360);
    const rawDate = plainText(tagValue(block, ["pubDate", "published", "updated", "dc:date"]));
    const parsedDate = rawDate ? new Date(rawDate) : null;
    const publishedAt = parsedDate && !Number.isNaN(parsedDate.getTime()) ? parsedDate.toISOString() : null;
    const category = categoryFor(feed.category, title, summary);
    if (/\b(cricket|ipl|football|tennis|celebrity|film release|box office|movie review|fashion week)\b/i.test(title)) continue;
    const baseItem = {
      id: "n-" + hash(link),
      title,
      summary: summary || "Open the original source for the full report.",
      category,
      source: feed.name,
      url: link,
      publishedAt
    };
    items.push({ ...baseItem, ...classifyExamRelevance(baseItem) });
  }
  return items;
}

module.exports = async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }

  res.setHeader("Cache-Control", "no-store, max-age=0");
  const results = await Promise.allSettled(FEEDS.map(async (feed) => {
    const response = await fetch(feed.url, {
      headers: { "User-Agent": "DailyBrief/1.0 (current-affairs reader)", "Accept": "application/rss+xml, application/xml, text/xml, */*" },
      signal: AbortSignal.timeout(7000),
      cache: "no-store"
    });
    if (!response.ok) throw new Error(feed.name + " returned HTTP " + response.status);
    return { feed, items: parseFeed(await response.text(), feed) };
  }));

  const all = [];
  const failedFeeds = [];
  let feedsUpdated = 0;
  for (let i = 0; i < results.length; i++) {
    const result = results[i];
    if (result.status === "fulfilled") {
      feedsUpdated++;
      all.push(...result.value.items);
    } else {
      failedFeeds.push(FEEDS[i].name);
    }
  }

  const cutoff = Date.now() - 8 * 24 * 60 * 60 * 1000;
  const seenUrls = new Set();
  const seenTitles = new Set();
  const stories = all
    .filter((item) => !item.publishedAt || new Date(item.publishedAt).getTime() >= cutoff)
    .filter((item) => {
      const urlKey = item.url.split("#")[0].replace(/\/$/, "").toLowerCase();
      const titleKey = item.title.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
      if (seenUrls.has(urlKey) || seenTitles.has(titleKey)) return false;
      seenUrls.add(urlKey);
      seenTitles.add(titleKey);
      return true;
    })
    .sort((a, b) => new Date(b.publishedAt || 0).getTime() - new Date(a.publishedAt || 0).getTime())
    .slice(0, 120);

  if (feedsUpdated === 0) {
    return res.status(502).json({ error: "News sources could not be reached. Please try refreshing again.", failedFeeds, updatedAt: new Date().toISOString() });
  }

  return res.status(200).json({
    stories,
    updatedAt: new Date().toISOString(),
    feedsUpdated,
    feedsTotal: FEEDS.length,
    failedFeeds,
    total: stories.length
  });
};
