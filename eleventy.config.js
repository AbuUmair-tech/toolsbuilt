const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const { buildCss } = require('./scripts/bundle-css.js');
const { buildSearchIndex } = require('./scripts/build-search-index.js');
const { generateAllCards } = require('./scripts/generate-og-cards.js');
const { syncEnglishCopies } = require('./scripts/i18n-sync.js');

function syncToolsDataJs() {
  const toolsPath = path.join(__dirname, 'src', '_data', 'tools.json');
  const catPath = path.join(__dirname, 'src', '_data', 'categories.json');
  const outPath = path.join(__dirname, 'src', 'assets', 'js', 'tools-data.js');
  if (fs.existsSync(toolsPath) && fs.existsSync(catPath)) {
    const tools = JSON.parse(fs.readFileSync(toolsPath, 'utf8'));
    const cats = JSON.parse(fs.readFileSync(catPath, 'utf8'));
    const catMap = new Map(cats.map(c => [c.slug, c.name]));
    // Listed tools only: country pages (listed: false) live under their parent tool
    const data = tools.filter(t => t.listed !== false).map(t => ({
      id: t.slug,
      name: t.name,
      url: `/tools/${t.slug}/`,
      icon: t.iconName || '',
      description: t.description || '',
      category: catMap.get(t.category) || t.category,
      categoryId: t.category,
      popular: !!t.popular,
      related: t.related || []
    }));
    const content = `/**\n * Shared Registry of ToolsBuilt Tools (Generated from tools.json & categories.json)\n */\n\nwindow.TOOLS_DATA = ${JSON.stringify(data, null, 2)};\n`;
    // Only write when changed: this file lives in src/, so an unconditional write
    // retriggers the --serve watcher after every build and loops forever.
    const current = fs.existsSync(outPath) ? fs.readFileSync(outPath, 'utf8') : null;
    if (current !== content) fs.writeFileSync(outPath, content, 'utf8');
  }
}

module.exports = function(eleventyConfig) {
  const isProduction = process.env.NODE_ENV === 'production' || process.env.SITE_ENV === 'production';

  // Watch CSS directory for hot reloading
  eleventyConfig.addWatchTarget('src/assets/css/');

  // Initial CSS, tools-data, and search index build to get hashes before any template renders
  // (tools.json / categories.json English text is regenerated from src/_data/i18n first)
  syncEnglishCopies();
  syncToolsDataJs();
  let cssBundle = buildCss({ isProduction });
  const builtLanguages = require('./scripts/i18n.js').loadLanguages().filter(l => l.enabled).map(l => l.code);
  const buildSearchIndexes = () => Object.fromEntries(builtLanguages.map(code => [code, buildSearchIndex({ lang: code })]));
  let searchBundles = buildSearchIndexes();

  eleventyConfig.on('eleventy.before', async () => {
    syncEnglishCopies();
    syncToolsDataJs();
    cssBundle = buildCss({ isProduction });
    searchBundles = buildSearchIndexes();
    await generateAllCards();
  });

  eleventyConfig.on('eleventy.after', async () => {
    syncToolsDataJs();
    buildCss({ isProduction });
    buildSearchIndexes();
  });

  // Languages: lang/dir data, localized page copies and URL filters
  eleventyConfig.addPlugin(require('./scripts/i18n.js'));

  // Shortcode for referencing content-hashed main CSS
  eleventyConfig.addShortcode('mainCss', function() {
    return cssBundle.cssPath;
  });

  // Content-hashed search index for a language: {{ lang | searchIndexUrl }}
  eleventyConfig.addFilter('searchIndexUrl', function(lang) {
    return (searchBundles[lang] || searchBundles.en).searchIndexPath;
  });

  // Global data for environment
  eleventyConfig.addGlobalData('env', {
    isProduction,
    siteEnv: process.env.SITE_ENV || (isProduction ? 'production' : 'development')
  });

  // Passthrough static files
  eleventyConfig.ignores.add('src/google5758f81e977de6a2.html');
  eleventyConfig.addPassthroughCopy({ 'src/CNAME': 'CNAME' });
  eleventyConfig.addPassthroughCopy({ 'src/.nojekyll': '.nojekyll' });
  eleventyConfig.addPassthroughCopy({ 'src/google5758f81e977de6a2.html': 'google5758f81e977de6a2.html' });
  eleventyConfig.addPassthroughCopy({ 'src/manifest.webmanifest': 'manifest.webmanifest' });
  // Browsers and crawlers request /favicon.ico at the root even when an SVG icon is declared
  eleventyConfig.addPassthroughCopy({ 'src/assets/img/favicon.ico': 'favicon.ico' });
  eleventyConfig.addPassthroughCopy({ 'src/assets': 'assets' });

  // Self-hosted formatter engines: pinned npm files -> /assets/vendor/<package>-<version>/
  for (const [src, dest] of Object.entries(require('./src/_data/vendor.js').passthrough)) {
    eleventyConfig.addPassthroughCopy({ [src]: dest });
  }

  // Passthrough tool-specific scripts and styles
  eleventyConfig.addPassthroughCopy('src/tools/**/*.js');
  eleventyConfig.addPassthroughCopy('src/tools/**/*.css');

  // Collections: filter drafts out of production builds. `post` is the English blog (feed,
  // sitemap, llms.txt and /blog/ list it); posts_<lang> holds one language's posts, including
  // translations in src/blog/<lang>/.
  const blogPosts = (collectionApi, code) => {
    const isProd = process.env.NODE_ENV === 'production' || process.env.SITE_ENV === 'production';
    return collectionApi.getFilteredByTag('post')
      .filter(item => (item.data.lang || 'en') === code)
      .filter(item => !(isProd && item.data.draft));
  };
  eleventyConfig.addCollection('post', collectionApi => blogPosts(collectionApi, 'en'));
  // Languages with their own blog list page (/<prefix>/blog/, src/blog/index-languages.njk)
  // uiString('ur', 'blog.index.title'): a UI string, for computed front matter
  eleventyConfig.addGlobalData('uiString', () => (code, key) => {
    const i18nData = require('./scripts/i18n-data.js');
    return i18nData.lookup(i18nData.ui(code), key);
  });
  eleventyConfig.addGlobalData('blogLanguages', () => require('./scripts/i18n.js').loadLanguages().filter(l => l.enabled && l.code !== 'en'));
  for (const code of builtLanguages) {
    eleventyConfig.addCollection(`posts_${code}`, collectionApi => blogPosts(collectionApi, code));
  }

  // Filters
  eleventyConfig.addFilter('findTool', function(tools, slug) {
    if (!tools || !Array.isArray(tools)) return null;
    return tools.find(t => t.slug === slug) || null;
  });

  eleventyConfig.addFilter('findCategory', function(categories, slug) {
    if (!categories || !Array.isArray(categories)) return null;
    return categories.find(c => c.slug === slug) || null;
  });

  // jsonStr: safely serialise a value into a JSON string literal for use inside
  // JSON-LD <script> blocks. Nunjucks' default {{ }} auto-escapes to &amp; / &#39;
  // which is invalid inside <script type="application/ld+json">.
  // Usage in template:  "name": {{ myVar | jsonStr }}
  const nunjucks = require('nunjucks');
  // Whole-unit money in the currency's home format, as ToolsBuilt.formatMoney does in the browser:
  // {{ 1200000 | money("INR") }} -> "₹12,00,000"
  eleventyConfig.addFilter('money', function(amount, currency) {
    const countries = JSON.parse(fs.readFileSync(path.join(__dirname, 'src', '_data', 'countries.json'), 'utf8'));
    const home = countries.find(c => c.currency === currency);
    const locale = home ? (home.lakhGrouping ? 'en-IN' : home.locale) : 'en-US';
    return new Intl.NumberFormat(locale, { style: 'currency', currency, maximumFractionDigits: 0 }).format(Number(amount) || 0);
  });

  // Money with two decimals in the currency's home format, as ToolsBuilt.money does in the browser:
  // {{ 21958.6 | money2("PKR") }} -> "Rs 21,958.60"
  eleventyConfig.addFilter('money2', function(amount, currency) {
    const countries = JSON.parse(fs.readFileSync(path.join(__dirname, 'src', '_data', 'countries.json'), 'utf8'));
    const home = countries.find(c => c.currency === currency);
    const locale = home ? (home.lakhGrouping ? 'en-IN' : home.locale) : 'en-US';
    return new Intl.NumberFormat(locale, { style: 'currency', currency, minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(Number(amount) || 0);
  });

  // Number.prototype.toFixed: {{ 2.3 | toFixed(2) }} -> "2.30"
  eleventyConfig.addFilter('toFixed', (n, digits = 2) => Number(n).toFixed(digits));

  // A tool's pure logic module (src/tools/<slug>/logic.js), for results rendered at build time:
  // {% set res = ('loan-emi-calculator' | toolLogic).calculateLoanEmi(2500000, 12, 5, 'years') %}
  eleventyConfig.addFilter('toolLogic', function(slug) {
    return require(path.join(__dirname, 'src', 'tools', slug, 'logic.js'));
  });

  // Rate as a percentage without trailing zeros: 0.2 -> "20%", 0.035 -> "3.5%"
  eleventyConfig.addFilter('pct', function(rate) {
    return `${Number((Number(rate) * 100).toFixed(4))}%`;
  });

  // Unified salary tax calculator data for the browser (#stc-data): every country, and every tax
  // dataset without its page text, with status labels in the page language where translated
  eleventyConfig.addFilter('salaryCalcData', function(countries, tax, noTax, lang) {
    const i18nData = require('./scripts/i18n-data.js');
    const countryPages = (i18nData.tool(lang || 'en', 'salary-tax-calculator') || {}).countryPages || {};
    const datasets = {};
    for (const d of Object.values(tax || {})) {
      const { page, notes, officialExamples, ...rates } = d;
      const out = JSON.parse(JSON.stringify(rates));
      const cp = countryPages[d.country] || {};
      out.sources = (d.sources || []).map(s => ({ url: s.url }));
      out.defaults = d.defaults || (page ? { salary: page.defaultSalary, period: page.defaultPeriod } : null);
      if (cp.statusLabel) out.statusLabel = cp.statusLabel;
      if (out.statuses && cp.statuses) {
        for (const [id, st] of Object.entries(out.statuses)) if (cp.statuses[id] && cp.statuses[id].label) st.label = cp.statuses[id].label;
      }
      datasets[`${d.country}:${d.taxYear}`] = out;
    }
    const statements = Object.fromEntries((noTax || []).map(c => [c.code, { url: c.source.url, verifiedOn: c.verifiedOn }]));
    return {
      countries: countries.map(({ code, name, currency, rules, years, currentYear, page }) => ({ code, name, currency, rules, years, currentYear, page })),
      datasets,
      noTax: statements
    };
  });

  // Country name in the page language: {{ "GB" | regionName }} -> "United Kingdom" / "Vereinigtes Königreich"
  eleventyConfig.addFilter('regionName', function(code) {
    const lang = (this.ctx && this.ctx.lang) || 'en';
    try { return new Intl.DisplayNames([lang], { type: 'region' }).of(code) || code; } catch (e) { return code; }
  });

  // First item with a matching `code` (countries, VAT presets, grading scales)
  eleventyConfig.addFilter('byCode', function(list, code) {
    return (list || []).find(item => item.code === code);
  });

  // Currencies offered by the shared currency selector: one per currency, in countries.json order
  eleventyConfig.addFilter('currencyOptions', function(countries) {
    // Currency names in the page language
    const names = new Intl.DisplayNames([(this.ctx && this.ctx.lang) || 'en'], { type: 'currency' });
    const seen = new Set();
    return (countries || []).filter(c => !seen.has(c.currency) && seen.add(c.currency)).map(c => {
      const symbol = new Intl.NumberFormat('en', { style: 'currency', currency: c.currency, currencyDisplay: 'narrowSymbol' })
        .formatToParts(1).find(part => part.type === 'currency').value;
      return { code: c.currency, country: c.code, symbol, name: names.of(c.currency) };
    });
  });

  eleventyConfig.addFilter('jsonStr', function(value) {
    if (value === null || value === undefined) return 'null';
    // Nunjucks auto-escapes values before filters run, so unescape HTML entities first.
    const unescape = v => String(v)
      .replace(/&amp;/g, '&')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>');
    // Arrays (e.g. sameAs) become JSON arrays of strings.
    const unescaped = Array.isArray(value) ? value.map(unescape) : unescape(value);
    // Return as SafeString so Nunjucks doesn't double-escape the JSON quotes.
    return new nunjucks.runtime.SafeString(JSON.stringify(unescaped));
  });

  // Tools shown in lists, counts, search and related blocks. A tool with `listed: false` (the
  // salary tax country pages) keeps its page, sitemap and llms.txt entry but is reached through
  // its `parent` tool.
  const isListed = t => !!t && t.listed !== false;
  eleventyConfig.addFilter('listed', function(tools) {
    return Array.isArray(tools) ? tools.filter(isListed) : [];
  });

  eleventyConfig.addFilter('filterByCategory', function(tools, catSlug) {
    if (!tools || !Array.isArray(tools)) return [];
    return tools.filter(t => t.category === catSlug && isListed(t));
  });

  eleventyConfig.addFilter('getRelatedTools', function(tool, allTools) {
    if (!tool || !tool.related || !Array.isArray(allTools)) return [];
    return tool.related
      .map(slug => allTools.find(t => t.slug === slug))
      .filter(isListed);
  });

  eleventyConfig.addFilter('getCategoryOtherTools', function(tool, allTools, limit = 4) {
    if (!tool || !Array.isArray(allTools)) return [];
    return allTools
      .filter(t => t.category === tool.category && t.slug !== tool.slug && isListed(t))
      .slice(0, limit);
  });

  eleventyConfig.addFilter('categoryUrl', function(slug) {
    return '/category/' + slug + '/';
  });

  eleventyConfig.addFilter('itemListSchema', function(tools, listName) {
    if (!tools || !Array.isArray(tools)) return '';
    const schema = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": listName || "Tools",
      "numberOfItems": tools.length,
      "itemListElement": tools.map((t, idx) => ({
        "@type": "ListItem",
        "position": idx + 1,
        "name": t.name,
        "description": t.description,
        "url": `https://toolsbuilt.com/tools/${t.slug}/`
      }))
    };
    return JSON.stringify(schema, null, 2);
  });

  eleventyConfig.addFilter('filterPopular', function(tools, limit) {
    if (!tools || !Array.isArray(tools)) return [];
    // Ordered by popularRank: the tools with the most search demand (Search Console) come first
    const popular = tools.filter(t => t.popular && isListed(t)).sort((a, b) => (a.popularRank || 99) - (b.popularRank || 99));
    return limit ? popular.slice(0, limit) : popular;
  });

  eleventyConfig.addFilter('faqPageSchema', function(faqItems) {
    if (!faqItems || !Array.isArray(faqItems)) return '';
    const schema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqItems.map(item => ({
        "@type": "Question",
        "name": item.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": item.answer
        }
      }))
    };
    return JSON.stringify(schema, null, 2);
  });

  eleventyConfig.addFilter('jsonify', function(value) {
    return JSON.stringify(value, null, 2);
  });

  eleventyConfig.addFilter('pluralize', function(count, word) {
    return Number(count) === 1 ? word : word + 's';
  });

  // Tool pages: split rendered body at <!-- tool-end --> into [tool, long-form]
  eleventyConfig.addFilter('splitToolContent', function(content) {
    const marker = '<!-- tool-end -->';
    const i = (content || '').indexOf(marker);
    return i === -1 ? [content || '', ''] : [content.slice(0, i), content.slice(i + marker.length)];
  });

  const languages = require('./scripts/i18n.js').loadLanguages();
  // In the page language (en-GB style for English)
  eleventyConfig.addFilter('humanDate', function(str) {
    if (!str) return '';
    const d = new Date(str);
    const lang = (this.ctx && this.ctx.lang) || 'en';
    const locale = lang === 'en' ? 'en-GB' : ((languages.find(l => l.code === lang) || {}).intlLocale || lang);
    return isNaN(d.getTime()) ? str : d.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });
  });

  // Blog Filters: readingTime, isoDate, readableDate, jsonStr
  // "6 min read" in the page language (blog.minRead in the UI strings)
  // Blog charts are 1600px wide; phones show them at about 360px. When the chart generator has
  // written a half-size copy (<name>-800.webp), offer both and let the browser pick.
  eleventyConfig.addTransform('blog-image-srcset', function(content) {
    if (!(this.page.outputPath || '').endsWith('.html') || !content.includes('/assets/blog/')) return content;
    return content.replace(/<img src="(\/assets\/blog\/[^"]+)\.webp" width="1600" height="900"/g, (match, base) => {
      if (!fs.existsSync(path.join(__dirname, 'src', `${base}-800.webp`))) return match;
      return `<img src="${base}.webp" srcset="${base}-800.webp 800w, ${base}.webp 1600w" sizes="(max-width: 900px) calc(100vw - 32px), 760px" width="1600" height="900"`;
    });
  });

  eleventyConfig.addFilter('readingTime', function(content) {
    const text = String(content || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    const words = text ? text.split(/\s+/).length : 0;
    const minutes = Math.max(1, Math.ceil(words / 200));
    const lang = (this.ctx && this.ctx.lang) || 'en';
    const i18nData = require('./scripts/i18n-data.js');
    const forms = i18nData.lookup(i18nData.ui(lang), 'blog.minRead');
    const form = forms[new Intl.PluralRules(lang).select(minutes)] || forms.other;
    return i18nData.format(form, { count: minutes });
  });

  eleventyConfig.addFilter('isoDate', function(date) {
    if (!date) return '';
    const d = date instanceof Date ? date : new Date(date);
    return isNaN(d.getTime()) ? '' : d.toISOString().split('T')[0];
  });

  eleventyConfig.addFilter('readableDate', function(date) {
    if (!date) return '';
    const d = date instanceof Date ? date : new Date(date);
    if (isNaN(d.getTime())) return String(date);
    // English keeps "November 18, 2026"; other languages use their own date format
    const lang = (this.ctx && this.ctx.lang) || 'en';
    const locale = lang === 'en' ? 'en-US' : ((languages.find(l => l.code === lang) || {}).intlLocale || lang);
    return d.toLocaleDateString(locale, { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  });


  // Heading text comes from rendered HTML, so quotes and ampersands arrive as entities
  function decodeEntities(text) {
    return text
      .replace(/&quot;/g, '"').replace(/&#0*39;|&#x0*27;|&apos;/gi, "'")
      .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&');
  }

  function slugifyHeading(text) {
    return decodeEntities(text)
      .toLowerCase()
      .replace(/<[^>]*>/g, '')
      // Letters and digits of any script stay, so Urdu or Hindi headings get usable ids
      .replace(/[^\p{L}\p{M}\p{N}_\s-]/gu, '')
      .trim()
      .replace(/\s+/g, '-');
  }

  eleventyConfig.addFilter('withHeadingIds', function(content) {
    if (!content) return '';
    return content.replace(/<(h[23])(\s*[^>]*)>(.*?)<\/\1>/gi, (match, tag, attrs, text) => {
      if (/id=["']/i.test(attrs)) return match;
      const cleanText = text.replace(/<[^>]*>/g, '').trim();
      const id = slugifyHeading(cleanText);
      return `<${tag} id="${id}"${attrs}>${text}</${tag}>`;
    });
  });

  eleventyConfig.addFilter('extractToc', function(content) {
    if (!content) return [];
    const toc = [];
    const regex = /<(h[23])\b([^>]*)>(.*?)<\/\1>/gi;
    let match;
    while ((match = regex.exec(content)) !== null) {
      const level = parseInt(match[1].slice(1), 10);
      const attrs = match[2];
      const rawText = match[3];
      // Plain text: the template escapes it once when it prints the link
      const text = decodeEntities(rawText.replace(/<[^>]*>/g, '').trim());
      const idMatch = attrs.match(/id=["']([^"']+)["']/i);
      const id = idMatch ? idMatch[1] : slugifyHeading(text);
      toc.push({ level, text, id });
    }
    return toc;
  });

  eleventyConfig.addFilter('filterGuidesByTool', function(posts, toolSlug) {
    if (!posts || !Array.isArray(posts) || !toolSlug) return [];
    // A post's main `tool`, or any slug in its `relatedTools` list
    return posts.filter(p => p.data && (p.data.tool === toolSlug || (p.data.relatedTools || []).includes(toolSlug)));
  });

  eleventyConfig.addFilter('filterOtherPosts', function(posts, currentUrl, limit = 3) {
    if (!posts || !Array.isArray(posts)) return [];
    return posts
      .filter(p => p.url !== currentUrl)
      .slice(0, limit);
  });

  // "Tools people also use" under a tool page: other tools from the same category that the
  // sidebar's related list (exclude) does not already show, topped up from other categories
  eleventyConfig.addFilter('moreFromCategory', function(currentTool, allTools, exclude = [], limit = 4) {
    if (!currentTool || !Array.isArray(allTools)) return [];
    const skip = new Set([currentTool.slug, ...exclude.map(t => t.slug)]);
    const pool = allTools.filter(t => isListed(t) && !skip.has(t.slug));
    return pool.filter(t => t.category === currentTool.category)
      .concat(pool.filter(t => t.category !== currentTool.category))
      .slice(0, limit);
  });

  eleventyConfig.addFilter('getCuratedRelatedTools', function(currentTool, allTools, limit = 4) {
    if (!currentTool || !Array.isArray(allTools)) return [];
    const result = [];
    const addedSlugs = new Set([currentTool.slug]);

    if (Array.isArray(currentTool.related)) {
      for (const slug of currentTool.related) {
        if (!addedSlugs.has(slug)) {
          const match = allTools.find(t => t.slug === slug);
          if (isListed(match)) {
            result.push(match);
            addedSlugs.add(slug);
            if (result.length >= limit) return result;
          }
        }
      }
    }

    for (const tool of allTools) {
      if (tool.category === currentTool.category && !addedSlugs.has(tool.slug) && isListed(tool)) {
        result.push(tool);
        addedSlugs.add(tool.slug);
        if (result.length >= limit) return result;
      }
    }

    for (const tool of allTools) {
      if (!addedSlugs.has(tool.slug) && isListed(tool)) {
        result.push(tool);
        addedSlugs.add(tool.slug);
        if (result.length >= limit) return result;
      }
    }

    return result.slice(0, limit);
  });

  eleventyConfig.addGlobalData('buildDate', () => new Date().toISOString().split('T')[0]);
  eleventyConfig.addGlobalData('currentYear', () => new Date().getFullYear());
  // Hyphenated data files are not valid Nunjucks names; expose them under camelCase too
  const readData = (file) => JSON.parse(fs.readFileSync(path.join(__dirname, 'src', '_data', file), 'utf8'));
  eleventyConfig.addGlobalData('vatRates', () => readData('vat-rates.json'));
  eleventyConfig.addGlobalData('gradingScales', () => readData('grading-scales.json'));

  // Non-empty values of an object, e.g. site.social -> ["https://github.com/..."]
  eleventyConfig.addFilter('presentValues', function(obj) {
    return Object.values(obj || {}).filter(Boolean);
  });

  // "30+" style label: tool count rounded down to the nearest 5 (never hard-coded)
  eleventyConfig.addFilter('roundDownTo', function(n, step = 5) {
    return Math.floor(Number(n) / step) * step;
  });

  eleventyConfig.addFilter('limit', function(arr, count) {
    if (!Array.isArray(arr)) return [];
    return arr.slice(0, count);
  });

  // Sitemap lastmod for pages that list tools (home, /tools/, a category): the newest content
  // date of the tools they list, so a rebuild without content changes keeps the same date
  eleventyConfig.addFilter('latestToolDate', function(allTools, categorySlug) {
    return (allTools || [])
      .filter(t => isListed(t) && (!categorySlug || t.category === categorySlug))
      .map(t => t.updated || '2026-10-15')
      .sort().pop() || '2026-10-15';
  });

  eleventyConfig.addFilter('fileLastmod', function(relativePath) {
    const fullPath = path.join(__dirname, relativePath);
    if (!fs.existsSync(fullPath)) return new Date().toISOString().split('T')[0];
    try {
      const content = fs.readFileSync(fullPath, 'utf8');
      const match = content.match(/^updated:\s*["']?([0-9]{4}-[0-9]{2}-[0-9]{2})["']?/m);
      if (match) return match[1];
    } catch (e) {}
    try {
      const gitDate = execSync(`git log -1 --format=%cs "${fullPath}"`, { encoding: 'utf8' }).trim();
      if (gitDate && /^\d{4}-\d{2}-\d{2}$/.test(gitDate)) {
        return gitDate;
      }
    } catch (e) {}
    try {
      const stat = fs.statSync(fullPath);
      return stat.mtime.toISOString().split('T')[0];
    } catch (e) {}
    return '2026-10-24';
  });

  function formatIsoDate(val) {
    if (!val) return '';
    const d = val instanceof Date ? val : new Date(val);
    return isNaN(d.getTime()) ? '' : d.toISOString().split('T')[0];
  }

  eleventyConfig.addFilter('latestSiteDate', function(tools, posts) {
    const dates = [];
    if (Array.isArray(tools)) {
      tools.forEach(t => {
        if (t.updated) {
          const iso = formatIsoDate(t.updated);
          if (iso) dates.push(iso);
        }
      });
    }
    if (Array.isArray(posts)) {
      posts.forEach(p => {
        const raw = (p.data && p.data.updated) || p.date;
        const iso = formatIsoDate(raw);
        if (iso) dates.push(iso);
      });
    }
    dates.sort().reverse();
    return dates[0] || '2026-10-15';
  });

  eleventyConfig.addFilter('blogPagesList', function(posts, pageSize = 9) {
    if (!Array.isArray(posts) || posts.length === 0) return [];
    const isProd = process.env.NODE_ENV === 'production' || process.env.SITE_ENV === 'production';
    const published = isProd ? posts.filter(p => !p.data.draft) : posts;
    const sorted = [...published].reverse();
    const totalPages = Math.ceil(sorted.length / pageSize) || 1;
    const pages = [];
    for (let i = 0; i < totalPages; i++) {
      const chunk = sorted.slice(i * pageSize, (i + 1) * pageSize);
      const latestPost = chunk[0];
      const raw = (latestPost && latestPost.data && latestPost.data.updated) || (latestPost && latestPost.date);
      const lastmod = formatIsoDate(raw) || '2026-10-24';
      pages.push({
        pageNumber: i + 1,
        url: i === 0 ? '/blog/' : `/blog/page/${i + 1}/`,
        lastmod
      });
    }
    return pages;
  });

  return {
    dir: {
      input: 'src',
      output: '_site',
      includes: '_includes',
      data: '_data'
    },
    templateFormats: ['html', 'njk', 'md'],
    htmlTemplateEngine: 'njk',
    markdownTemplateEngine: 'njk'
  };
};
