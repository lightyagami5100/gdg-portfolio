import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const {
  PROJECTS,
  validateContactForm,
  buildMailtoHref,
  computeScrollProgress,
  computeBioRevealCount,
  createInkPlume,
  stepInkPlumes,
} = require('../script.js');

test('validateContactForm rejects empty required fields', () => {
  const result = validateContactForm({ name: '', email: '', message: '' });
  assert.equal(result.isValid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.message);
});

test('validateContactForm rejects invalid email and short message', () => {
  const result = validateContactForm({
    name: 'Amina',
    email: 'not-an-email',
    message: 'Hi',
  });
  assert.equal(result.isValid, false);
  assert.equal(result.errors.name, undefined);
  assert.ok(result.errors.email);
  assert.ok(result.errors.message);
});

test('validateContactForm accepts valid input and trims whitespace', () => {
  const result = validateContactForm({
    name: '  Amina Khan  ',
    email: ' amina@example.com ',
    message: '  Interested in an offline RAG deployment for our school network. ',
  });
  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
  assert.equal(result.values.name, 'Amina Khan');
  assert.equal(result.values.email, 'amina@example.com');
});

test('buildMailtoHref encodes recipient, subject, and message body', () => {
  const href = buildMailtoHref('abdulrahmang5100@gmail.com', {
    name: 'Amina Khan',
    email: 'amina@example.com',
    message: 'Let us collaborate on OSINT tooling.',
  });
  assert.ok(href.startsWith('mailto:abdulrahmang5100%40gmail.com?subject='));
  assert.ok(href.includes(encodeURIComponent('Amina Khan')));
  assert.ok(href.includes(encodeURIComponent('Let us collaborate on OSINT tooling.')));
});

test('computeScrollProgress clamps smoothly between 0 and 1', () => {
  assert.equal(computeScrollProgress(0, 3000, 900), 0);
  assert.equal(computeScrollProgress(1050, 3000, 900), 0.5);
  assert.equal(computeScrollProgress(5000, 3000, 900), 1);
  assert.equal(computeScrollProgress(-50, 3000, 900), 0);
});

test('computeBioRevealCount scales word count as element scrolls into reading zone', () => {
  const early = computeBioRevealCount(850, 900, 40);
  const mid = computeBioRevealCount(520, 900, 40);
  const full = computeBioRevealCount(240, 900, 40);
  assert.ok(early >= 1 && early < mid);
  assert.ok(mid < full);
  assert.equal(full, 40);
});

test('ink plumes diffuse, react to pointer stir, and expire non-ambient drops', () => {
  const ambient = createInkPlume(400, 300, { ambient: true, maxRadius: 160, radius: 120 });
  const drop = createInkPlume(420, 310, { ambient: false, maxRadius: 120, radius: 20, life: 2 });

  const stepped = stepInkPlumes(
    [ambient, drop],
    { x: 405, y: 300, vx: 20, vy: 10, active: true },
    { width: 1200, height: 640 }
  );
  assert.equal(stepped.length, 2);
  assert.ok(stepped[0].vx > 0, 'pointer stir imparts horizontal velocity');
  assert.ok(stepped[1].radius > 20, 'dropped ink plume expands');

  const afterExpire = stepInkPlumes(stepped, { active: false }, { width: 1200, height: 640 });
  assert.equal(afterExpire.length, 1, 'non-ambient drop expires cleanly after its life');
  assert.equal(afterExpire[0].ambient, true);
});

test('all 4 projects have valid external URLs and existing image assets', () => {
  const ids = Object.keys(PROJECTS);
  assert.deepEqual(ids, ['nova', 'overwatch', 'flux', 'jezero']);

  for (const id of ids) {
    const project = PROJECTS[id];
    assert.ok(project.link.startsWith('https://'), `${id} link must be https`);
    assert.notEqual(project.link, '#');
    const imagePath = path.resolve(process.cwd(), project.image);
    assert.equal(fs.existsSync(imagePath), true, `Missing asset for ${id}: ${project.image}`);
  }
});

test('index.html has zero placeholder # external links and links root styles.css and script.js', () => {
  const html = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf8');
  assert.ok(html.includes('href="styles.css"'));
  assert.ok(html.includes('src="script.js"'));
  assert.equal(html.includes('href="#"'), false);
  assert.equal(html.includes('/src/main.tsx'), false);
});
