/** Storefront pages for the browser checks (layout-check and a11y-check). */
import { pickArticleHref } from './run-rules.mjs';

const onPasswordPage = (url) => new URL(url).pathname.includes('password');

/** Enters the storefront password when the page asks for it; returns whether it did. */
export async function handlePasswordPage(page) {
    if (!onPasswordPage(page.url())) return false;

    const password = process.env.STOREFRONT_PASSWORD;
    if (!password) {
        throw new Error(
            'Storefront password page detected. Set STOREFRONT_PASSWORD in the environment (never commit it).',
        );
    }

    await page.fill('input[name="password"]', password);
    await page.click('button[type="submit"], input[type="submit"]');
    await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
    if (onPasswordPage(page.url())) throw new Error('The storefront did not accept STOREFRONT_PASSWORD.');
    return true;
}

/** Opens a page; the password form leads to the homepage, so the page is then opened again. */
export async function openPage(page, url, options) {
    const response = await page.goto(url, options);
    return (await handlePasswordPage(page)) ? page.goto(url, options) : response;
}

/** Why the browser is not on the requested page, or null: a redirect can end on another valid page. */
export function landingProblem(requestedUrl, currentUrl) {
    const place = (value) => {
        const { origin, pathname } = new URL(value);
        return origin + (pathname.replace(/\/+$/, '') || '/');
    };
    // A parameter may be added on the way, never lost: /search without its term is another page.
    const current = new URL(currentUrl).searchParams;
    const sameQuery = [...new URL(requestedUrl).searchParams].every(([key, value]) => current.getAll(key).includes(value));
    return sameQuery && place(requestedUrl) === place(currentUrl) ? null : `ended on ${currentUrl}, not on ${requestedUrl}`;
}

export async function discoverPages(page, baseUrl, config) {
    const pages = { ...config.fixedPages };
    for (const alt of config.alternateTemplates ?? []) {
        pages[alt.key] = alt.path;
    }
    for (const pin of config.pinnedUrls ?? []) {
        pages[pin.key] = pin.path;
    }

    const collectionUrl = new URL(config.fixedPages['collection-all'] || '/collections/all', baseUrl).href;
    await openPage(page, collectionUrl, { waitUntil: 'domcontentloaded', timeout: 60000 });

    const productHref = await page.evaluate(() => {
        const link = document.querySelector(
            'a[href*="/products/"]:not([href*="cdn.shopify"])',
        );
        return link ? link.getAttribute('href') : null;
    });
    if (!productHref) {
        throw new Error('Discovery failed: no product link found on /collections/all.');
    }
    pages.product = normalizeStorePath(productHref);

    const blogPath = await discoverBlogPath(page, baseUrl);
    if (!blogPath) {
        throw new Error('Discovery failed: no blog link found (tried /, /blogs, /collections/all, and sitemap_blogs_1.xml).');
    }
    pages.blog = blogPath;

    await openPage(page, new URL(blogPath, baseUrl).href, { waitUntil: 'domcontentloaded', timeout: 60000 });
    const hrefs = await page.evaluate(() =>
        [...document.querySelectorAll('a[href*="/blogs/"]')].map((a) => a.getAttribute('href') || ''),
    );
    const articleHref = pickArticleHref(hrefs);
    if (!articleHref) {
        throw new Error(`Discovery failed: no article link found on blog ${blogPath}.`);
    }
    pages.article = normalizeStorePath(articleHref);
    await openPage(page, new URL(pages.article, baseUrl).href, {
        waitUntil: 'domcontentloaded',
        timeout: 60000,
    });
    const ogType = await page.evaluate(
        () => document.querySelector('meta[property="og:type"]')?.getAttribute('content') ?? null,
    );
    if (ogType !== 'article') {
        throw new Error(
            `Discovery failed: ${pages.article} is not an article page (og:type is ${ogType ?? 'missing'}).`,
        );
    }

    return pages;
}

function normalizeStorePath(href) {
    if (href.startsWith('http')) {
        const u = new URL(href);
        return u.pathname + u.search;
    }
    return href.startsWith('/') ? href : `/${href}`;
}

async function discoverBlogPath(page, baseUrl) {
    const scanPaths = ['/', '/blogs', '/collections/all'];
    for (const scanPath of scanPaths) {
        await openPage(page, new URL(scanPath, baseUrl).href, {
            waitUntil: 'domcontentloaded',
            timeout: 60000,
        });
        const href = await page.evaluate(() => {
            for (const a of document.querySelectorAll('a[href*="/blogs/"]')) {
                const raw = a.getAttribute('href') || '';
                const path = raw.split('?')[0].split('#')[0];
                const match = path.match(/\/blogs\/[^/]+/);
                if (match) return match[0];
            }
            return null;
        });
        if (href) return href;
    }

    try {
        const res = await fetch(new URL('/sitemap_blogs_1.xml', baseUrl), {
            signal: AbortSignal.timeout(15000),
        });
        if (res.ok) {
            const xml = await res.text();
            const loc = xml.match(/<loc>([^<]+)<\/loc>/);
            if (loc) return new URL(loc[1]).pathname;
        }
    } catch {
        /* try next */
    }

    return null;
}
