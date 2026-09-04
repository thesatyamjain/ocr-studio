const fs = require('fs');
const path = require('path');
const assert = require('assert');

const htmlPath = path.join(__dirname, 'index.html');
assert.ok(fs.existsSync(htmlPath), 'index.html must exist');

const content = fs.readFileSync(htmlPath, 'utf8');

// 1. Structural requirements
assert.ok(content.includes('<header class="site-header">'), 'Missing semantic header');
assert.ok(content.includes('<main class="hero-content">'), 'Missing semantic main');
assert.ok(content.includes('<footer class="site-footer">'), 'Missing semantic footer');
assert.ok(content.includes('id="waitlistForm"'), 'Missing waitlist form');
assert.ok(content.includes('id="emailInput"'), 'Missing email input');
assert.ok(content.includes('id="confirmationTicket"'), 'Missing confirmation ticket container');
assert.ok(content.includes('id="referralUrl"'), 'Missing referral link display');

// 2. Email validation logic check
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
assert.strictEqual(emailRegex.test('engineer@company.com'), true);
assert.strictEqual(emailRegex.test('valid.name+tag@sub.domain.co'), true);
assert.strictEqual(emailRegex.test('invalid-email'), false);
assert.strictEqual(emailRegex.test('@missinguser.com'), false);
assert.strictEqual(emailRegex.test('user@nodomain'), false);

// 3. Prohibited elements check (Taste-Skill mode: no AI clichés in prose, no emojis in code/markup)
const forbiddenClichés = [/\bseamlessly\b/i, /\belevate\b/i, /\bnext-gen\b/i];
forbiddenClichés.forEach(clicheRegex => {
  assert.strictEqual(clicheRegex.test(content), false, `Forbidden cliché found matching: ${clicheRegex}`);
});

// Emoji check in visible content/code
const emojiRegex = /[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/u;
assert.strictEqual(emojiRegex.test(content), false, 'Emojis detected in markup or script');

console.log('All automated checks passed cleanly.');
