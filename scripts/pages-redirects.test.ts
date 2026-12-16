import { describe, expect, test } from 'bun:test';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import {
    collectPagesRedirects,
    PAGES_STATIC_REDIRECT_LIMIT,
    pagesRedirectsFile,
    writePagesRedirects,
} from '../docs/.vitepress/pages-redirects';
import { slashRedirectHtml } from '../docs/.vitepress/url-fallbacks';

const page = '<!doctype html><html><head><title>Page</title></head><body>real</body></html>';

function dist(files: Record<string, string>): string {
    const dir = mkdtempSync(path.join(tmpdir(), 'airreps-redirects-'));
    for (const [file, html] of Object.entries(files)) {
        mkdirSync(path.dirname(path.join(dir, file)), { recursive: true });
        writeFileSync(path.join(dir, file), html);
    }
    return dir;
}

const sorted = (rules: { from: string; to: string }[]) =>
    [...rules].sort((a, b) => a.from.localeCompare(b.from));

describe('Cloudflare Pages _redirects from the HTML forwards', () => {
    test('turns every kind of forward into a 301 without shadowing real pages', () => {
        const dir = dist({
            '404.html': `<meta http-equiv="refresh" content="0; url=/">`,
            'index.html': page,
            'da/index.html': page,
            // Trailing-slash spelling of a real page: only /useful-apps/ is redirected.
            'useful-apps.html': page,
            'useful-apps/index.html': slashRedirectHtml('/useful-apps'),
            // Section folder: both spellings.
            'links/info.html': page,
            'links/index.html': slashRedirectHtml('/links/info'),
            // Product family page rendered by VitePress (content before http-equiv).
            'version-info/pro.html': page,
            'version-info/airpods-pro.html':
                '<html><head><meta content="0; url=/version-info/pro#airpods-pro" http-equiv="refresh"></head><body>long page</body></html>',
            'version-info/airpods-pro/index.html':
                '<meta http-equiv="refresh" content="0; url=/version-info/pro#airpods-pro">',
            // Moved page with an .html twin.
            'introduction/dictionary.html': page,
            'dictionary/agent.html':
                '<meta http-equiv="refresh" content="0; url=/introduction/dictionary">',
            'dictionary/agent/index.html':
                '<meta http-equiv="refresh" content="0; url=/introduction/dictionary">',
            // A forward to itself is ignored, so it can never loop.
            'loop/index.html': '<meta http-equiv="refresh" content="0; url=/loop/">',
            'assets/x.html': '<meta http-equiv="refresh" content="0; url=/elsewhere">',
        });
        try {
            expect(sorted(collectPagesRedirects(dir))).toEqual([
                { from: '/dictionary/agent', to: '/introduction/dictionary' },
                { from: '/dictionary/agent/', to: '/introduction/dictionary' },
                { from: '/links', to: '/links/info' },
                { from: '/links/', to: '/links/info' },
                { from: '/loop', to: '/loop/' },
                { from: '/useful-apps/', to: '/useful-apps' },
                { from: '/version-info/airpods-pro', to: '/version-info/pro#airpods-pro' },
                { from: '/version-info/airpods-pro/', to: '/version-info/pro#airpods-pro' },
            ]);
        } finally {
            rmSync(dir, { force: true, recursive: true });
        }
    });

    test('writes moved pages first and keeps within the Pages limit', () => {
        const moved = { from: '/ordering/kakobuy', to: '/ordering/zentbuy' };
        const slashes = Array.from({ length: PAGES_STATIC_REDIRECT_LIMIT + 5 }, (_, i) => ({
            from: `/p${i}/`,
            to: `/p${i}`,
        }));
        const { text, dropped } = pagesRedirectsFile([...slashes, moved]);
        const rules = text.split('\n').filter((line) => line.startsWith('/'));
        expect(rules).toHaveLength(PAGES_STATIC_REDIRECT_LIMIT);
        expect(rules[0]).toBe('/ordering/kakobuy /ordering/zentbuy 301');
        expect(dropped).toBe(6);
        expect(() => pagesRedirectsFile([{ from: '/a b', to: '/c' }])).toThrow();
    });

    test('writes _redirects into the build folder', () => {
        const dir = dist({
            'links/info.html': page,
            'links/index.html': slashRedirectHtml('/links/info'),
        });
        try {
            expect(writePagesRedirects(dir)).toBe(2);
            expect(readFileSync(path.join(dir, '_redirects'), 'utf8')).toContain(
                '/links/ /links/info 301\n'
            );
        } finally {
            rmSync(dir, { force: true, recursive: true });
        }
    });
});
