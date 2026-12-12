#!/usr/bin/env node
/**
 * Post-build smoke & internal link verifier for dist/.
 * Ensures core static artifacts exist and no internal href points to a missing route or asset.
 */

import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';

const distDir = resolve('dist');
const requiredFiles = ['index.html', '404.html', 'favicon.svg', 'robots.txt', '_headers'];
const errors = [];

for (const file of requiredFiles) {
  if (!existsSync(join(distDir, file))) {
    errors.push(`Missing required build output: dist/${file}`);
  }
}

if (!existsSync(join(distDir, 'pagefind', 'pagefind.js'))) {
  errors.push('Missing Pagefind static search index: dist/pagefind/pagefind.js');
}

function walkHtml(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      walkHtml(full, out);
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      out.push(full);
    }
  }
  return out;
}

function targetExists(hrefPath) {
  const clean = decodeURIComponent(hrefPath.split('#')[0].split('?')[0]);
  if (!clean || clean === '/') {
    return existsSync(join(distDir, 'index.html'));
  }
  const rel = clean.replace(/^\/+/, '');
  const exact = join(distDir, rel);
  if (existsSync(exact) && statSync(exact).isFile()) {
    return true;
  }
  if (existsSync(join(exact, 'index.html'))) {
    return true;
  }
  if (existsSync(`${exact}.html`)) {
    return true;
  }
  return false;
}

const htmlFiles = walkHtml(distDir);
const hrefRegex = /href="(\/[^"]*)"/g;
let checkedLinks = 0;

for (const file of htmlFiles) {
  const content = readFileSync(file, 'utf8');
  for (const match of content.matchAll(hrefRegex)) {
    const href = match[1];
    if (href.startsWith('//')) continue;
    checkedLinks += 1;
    if (!targetExists(href)) {
      const relFile = file.slice(distDir.length + 1);
      errors.push(`Broken internal link in ${relFile}: ${href}`);
    }
  }
}

if (errors.length > 0) {
  console.error(`Site verification failed with ${errors.length} error(s):`);
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(`Verified ${htmlFiles.length} HTML pages and ${checkedLinks} internal links in dist/.`);
