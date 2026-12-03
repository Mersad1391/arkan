import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = process.cwd();
const languages = ['RTL', 'LTR'];
const demos = [
  '01-Medical', '02-Creative', '03-Corporate', '04-E-Commerce', '05-Motion',
  '06-Education', '07-Fintech', '08-Real-Estate', '09-SaaS', '10-Beauty'
];
const routePages = ['index.html', 'forgot-password.html', 'admin.html', 'register.html', 'verify-otp.html', 'reset-password.html'];
const errors = [];
const warnings = [];
const checkedJavaScriptFiles = new Set();
const validateJavaScript = (source, label) => {
  try {
    new vm.Script(source, { filename: label });
  } catch (error) {
    errors.push('JavaScript syntax error in ' + label + ': ' + error.message);
  }
};
const exists = (file) => fs.existsSync(path.join(root, file));
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const hasClass = (source, className) => [...source.matchAll(/\bclass=["']([^"']+)["']/gi)].some((match) => match[1].split(/\s+/).includes(className));

for (const language of languages) {
  for (const demo of demos) {
    const base = language + '/' + demo + '/';
    for (const page of routePages) {
      const file = base + page;
      if (!exists(file)) {
        errors.push('Missing route: ' + file);
        continue;
      }
      if ((page === 'index.html' || page === 'forgot-password.html') && !read(file).includes('../../shared/js/arkan-auth-flow.js')) {
        errors.push('Missing shared auth script: ' + file);
      }
      if (page === 'admin.html' && !read(file).includes('../../shared/js/arkan-admin-demo.js')) {
        errors.push('Missing shared admin preview script: ' + file);
      }

      const pageHtml = read(file);
      const scriptTags = [...pageHtml.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)];
      for (let scriptIndex = 0; scriptIndex < scriptTags.length; scriptIndex += 1) {
        const attributes = scriptTags[scriptIndex][1] || '';
        const inlineSource = scriptTags[scriptIndex][2] || '';
        const typeMatch = attributes.match(/\btype=["']([^"']+)["']/i);
        const scriptType = (typeMatch?.[1] || '').toLowerCase();
        if (scriptType && !/(?:java|ecma)script|module/.test(scriptType)) continue;
        const srcMatch = attributes.match(/\bsrc=["']([^"']+)["']/i);
        if (srcMatch) {
          const scriptReference = srcMatch[1];
          if (/^(?:https?:|data:|\/\/)/i.test(scriptReference)) continue;
          const scriptPath = path.resolve(root, path.dirname(file), scriptReference.split(/[?#]/)[0]);
          if (scriptPath.startsWith(root + path.sep) && fs.existsSync(scriptPath) && scriptPath.endsWith('.js') && !checkedJavaScriptFiles.has(scriptPath)) {
            checkedJavaScriptFiles.add(scriptPath);
            validateJavaScript(fs.readFileSync(scriptPath, 'utf8'), path.relative(root, scriptPath));
          }
        } else if (inlineSource.trim()) {
          validateJavaScript(inlineSource, file + ' inline script #' + (scriptIndex + 1));
        }
      }
      const localRefs = [...pageHtml.matchAll(/(?:src|href)=["']([^"']+)["']/gi)].map((match) => match[1]);
      for (const reference of localRefs) {
        if (/^(?:https?:|data:|mailto:|tel:|#|javascript:)/i.test(reference)) continue;
        const cleanReference = reference.split(/[?#]/)[0];
        if (!cleanReference) continue;
        const resolved = path.resolve(root, path.dirname(file), cleanReference);
        if (!resolved.startsWith(root + path.sep) && resolved !== root) {
          errors.push('Reference escapes project root: ' + file + ' -> ' + reference);
        } else if (!fs.existsSync(resolved)) {
          errors.push('Broken local reference: ' + file + ' -> ' + reference);
        }
      }
    }

    const indexPath = base + 'index.html';
    if (!exists(indexPath)) continue;
    const html = read(indexPath);
    const imageFreeDemos = new Set(['03-Corporate', '05-Motion', '10-Beauty']);
    const imageTag = (html.match(/<img class="demo-photo"[^>]*>/) || [])[0] || '';

    if (imageFreeDemos.has(demo)) {
      // These demos intentionally use CSS/animated visual compositions instead of a hero photograph.
      if (imageTag) warnings.push('Unexpected hero photograph in intentionally image-free demo: ' + indexPath);
      if (!hasClass(html, 'auth-container') || !hasClass(html, 'glass-card')) {
        errors.push('Missing authentication layout in image-free demo: ' + indexPath);
      }
    } else {
      const fallback = (imageTag.match(/this\.src='([^']+)'/) || [])[1];
      if (!imageTag) errors.push('Missing hero image: ' + indexPath);
      if (!imageTag.includes('loading="eager"') || !imageTag.includes('fetchpriority="high"')) {
        warnings.push('Hero image priority attributes missing: ' + indexPath);
      }
      if (!fallback) errors.push('Missing local image fallback: ' + indexPath);
      else if (!exists(base + fallback.replace(/^\.\//, ''))) {
        errors.push('Fallback path does not exist: ' + indexPath + ' -> ' + fallback);
      }
      if (!html.includes('class="hero-copy"')) errors.push('Missing hero copy: ' + indexPath);
    }
  }
}

const cssPath = 'assets/css/arkan-art-direction.css';
if (!exists(cssPath)) errors.push('Missing shared art-direction stylesheet.');
else {
  const css = read(cssPath);
  if ((css.match(/{/g) || []).length !== (css.match(/}/g) || []).length) errors.push('Unbalanced CSS braces.');
  if (css.includes('body[class*="arkan-"] .brand-hero-panel > *,')) errors.push('Legacy rule still hides all hero panel children.');
  const motionKeyframes = ['arkanPlanetSpin', 'arkanOrbitLogin', 'arkanOrbitRegister', 'arkanOrbitOtp'];
  for (const keyframe of motionKeyframes) {
    if (!css.includes('@keyframes ' + keyframe)) {
      errors.push('Missing Motion animation keyframes: ' + keyframe);
    }
  }
  if (!css.includes('animation: arkanPlanetSpin') ||
      !css.includes('animation: arkanOrbitLogin') ||
      !css.includes('animation: arkanOrbitRegister') ||
      !css.includes('animation: arkanOrbitOtp')) {
    errors.push('Motion planet/orbit animation selectors are incomplete.');
  }
}

const catalogPath = 'Demo-Showcase/index.html';
if (!exists(catalogPath)) errors.push('Missing demo catalog.');
else {
  const catalog = read(catalogPath);
  // Catalog cards are generated from demoData at runtime, so validate the data
  // source and renderer instead of looking for static HTML article elements.
  const dataMatch = catalog.match(/var demoData\s*=\s*\[([\s\S]*?)\n\];/);
  const demoEntries = dataMatch ? [...dataMatch[1].matchAll(/\{\s*id:'(\d{2})'/g)].map((match) => match[1]) : [];
  const uniqueDemoEntries = new Set(demoEntries);
  const rendersDemoCards = /art\.className\s*=\s*['"]demo['"]/.test(catalog) && /grid\.appendChild\(art\)/.test(catalog);
  if (demoEntries.length !== 10 || uniqueDemoEntries.size !== 10) {
    errors.push('Expected 10 unique catalog demo data entries; found ' + uniqueDemoEntries.size + '.');
  }
  if (!rendersDemoCards) errors.push('Catalog demo card renderer is missing or incomplete.');
  if (!catalog.includes('id="about"') || !catalog.includes('href="#about"')) errors.push('Catalog About section or navigation link is missing.');
}

const fallbackFiles = demos.map((demo) => {
  const names = ['medical.svg','creative.svg','corporate.svg','ecommerce.svg','motion.svg','education.svg','fintech.svg','real-estate.svg','saas.svg','beauty.svg'];
  return 'assets/images/demos/' + names[demos.indexOf(demo)];
});
for (const file of fallbackFiles) if (!exists(file)) errors.push('Missing bundled fallback artwork: ' + file);

console.log('ARKAN source validation');
console.log('Demo variants checked: ' + (languages.length * demos.length));
console.log('Route pages checked: ' + (languages.length * demos.length * routePages.length));
console.log('Errors: ' + errors.length + ' | Warnings: ' + warnings.length);
for (const warning of warnings) console.warn('WARN: ' + warning);
for (const error of errors) console.error('FAIL: ' + error);
if (errors.length) process.exitCode = 1;
else console.log('PASS: repository structure and source-level checks passed.');
