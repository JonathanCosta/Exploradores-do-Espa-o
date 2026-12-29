const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');

function read(file) {
  return fs.readFileSync(path.join(ROOT, file), 'utf8');
}

function localAssetExists(reference) {
  const clean = reference.split('#')[0].split('?')[0].replace(/^\.\//, '');
  return fs.existsSync(path.join(ROOT, clean));
}

test('manifest.json é válido e contém apenas os ícones necessários', () => {
  const manifest = JSON.parse(read('manifest.json'));
  assert.ok(Array.isArray(manifest.icons));
  assert.equal(manifest.icons.length, 4);

  const findIcon = (src, sizes, purpose) =>
    manifest.icons.find(icon =>
      icon.src === src &&
      icon.sizes === sizes &&
      (icon.purpose || 'any') === purpose
    );

  assert.ok(findIcon('icons/android/launchericon-192x192.png', '192x192', 'any'));
  assert.ok(findIcon('icons/android/launchericon-512x512.png', '512x512', 'any'));
  assert.ok(findIcon('icons/android/launchericon-512x512.png', '512x512', 'maskable'));
  assert.ok(findIcon('icons/ios/180.png', '180x180', 'any'));

  for (const icon of manifest.icons) {
    assert.doesNotMatch(icon.src, /^(?:https?:)?\/\//i);
    assert.ok(localAssetExists(icon.src), `ícone ausente: ${icon.src}`);
  }

  assert.ok(!manifest.icons.some(icon => icon.src.includes('/windows/')));
  assert.ok(!manifest.icons.some(icon => icon.src === 'icons/ios/1024.png'));
});

test('service-worker.js usa cache v3, sem CDN e só com assets existentes', () => {
  const sw = read('service-worker.js');

  assert.match(sw, /exploradores-do-espaco-v3/);
  assert.doesNotMatch(sw, /https?:\/\//i);
  assert.doesNotMatch(sw, /cdn\.|googleapis|gstatic/i);

  const block = sw.match(/const ASSETS_TO_CACHE\s*=\s*\[([\s\S]*?)\];/);
  assert.ok(block, 'ASSETS_TO_CACHE não encontrado');

  const assets = [...block[1].matchAll(/['"]([^'"]+)['"]/g)].map(match => match[1]);
  assert.ok(assets.length > 0);

  for (const asset of assets) {
    assert.doesNotMatch(asset, /^(?:https?:)?\/\//i);
    assert.ok(localAssetExists(asset), `asset inexistente no cache: ${asset}`);
  }

  assert.ok(!assets.some(asset => asset.includes('logo.png')));
});

test('index.html não referencia CDN nem Google Fonts', () => {
  const html = read('index.html');

  assert.doesNotMatch(html, /cdn\.tailwindcss\.com/i);
  assert.doesNotMatch(html, /fonts\.googleapis\.com/i);
  assert.doesNotMatch(html, /fonts\.gstatic\.com/i);
  assert.doesNotMatch(html, /@import\s+(?:url\()?['"]?https?:/i);
  assert.doesNotMatch(html, /https?:\/\//i);
});

test('caminhos locais referenciados pelo index.html existem', () => {
  const html = read('index.html');
  const references = [...html.matchAll(/(?:href|src)\s*=\s*["']([^"']+)["']/g)]
    .map(match => match[1])
    .filter(ref => !/^(?:#|data:|mailto:|tel:)/i.test(ref));

  for (const ref of references) {
    assert.doesNotMatch(ref, /^(?:https?:)?\/\//i);
    assert.ok(localAssetExists(ref), `caminho local inexistente: ${ref}`);
  }

  assert.match(html, /serviceWorker\.register\(['"]\.\/service-worker\.js['"]\)/);
  assert.ok(localAssetExists('./service-worker.js'));
});

test('normalização de acentos continua presente', () => {
  const html = read('index.html');

  assert.ok(html.includes('normalize("NFD")'));
  assert.ok(html.includes('replace(/[\\u0300-\\u036f]/g, "")'));
  assert.match(html, /function normalizeText\(text\)/);
});

test('trava anti-farming do quiz continua presente', () => {
  const html = read('index.html');

  assert.match(html, /let quizLocked = false;/);
  assert.ok((html.match(/if \(quizLocked\) return;/g) || []).length >= 3);
  assert.match(html, /quizLocked = true;/);
  assert.match(html, /clearTimeout\(pendingQuizTimeout\)/);
  assert.match(html, /#quiz-options button, #quiz-keyboard button/);
  assert.match(html, /btn\.disabled = true/);
});
