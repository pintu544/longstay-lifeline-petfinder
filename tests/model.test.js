const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const model = require('../model.js');

const completePet = {
  type: 'dog', ageMonths: 24, size: 'small', sex: 'female', vaccinated: true,
  sterilized: true, healthComplete: true, photoCount: 3, hasVideo: false,
  descriptionWords: 40, feeRM: 100, darkness: 0.4
};

test('scores stay bounded for extreme and junk inputs without throwing', () => {
  const cases = [null, undefined, 'bad input', {}, { ageMonths: Infinity, darkness: NaN }, {
    type: '<script>', ageMonths: 1e300, size: 'giant', sex: {}, vaccinated: 'yes',
    photoCount: -999, descriptionWords: Infinity, feeRM: -20, darkness: 20
  }, { ageMonths: Symbol('invalid') }, Object.defineProperty({}, 'ageMonths', { get() { throw new Error('junk getter'); } }),
  { ageMonths: 0, photoCount: 0, feeRM: 0, darkness: 0 }, {
    ageMonths: 180, photoCount: 100, descriptionWords: 10000, feeRM: 100000, darkness: 1
  }];
  for (const input of cases) {
    const result = model.scoreListing(input);
    assert.ok(Number.isFinite(result.probability));
    assert.ok(result.probability >= 0 && result.probability <= 1);
    assert.ok(result.riskScore >= 0 && result.riskScore <= 100);
    assert.ok(['low', 'medium', 'high'].includes(result.band));
  }
});

test('older age increases risk when other listing features are held constant', () => {
  const young = model.scoreListing({ ...completePet, ageMonths: 6 });
  const old = model.scoreListing({ ...completePet, ageMonths: 120 });
  assert.ok(old.probability > young.probability);
});

test('more photos decrease risk when other listing features are held constant', () => {
  const few = model.scoreListing({ ...completePet, photoCount: 1 });
  const many = model.scoreListing({ ...completePet, photoCount: 8 });
  assert.ok(many.probability < few.probability);
});

test('poor-listing drivers are fixable, non-empty, and sorted by descending individual drop', () => {
  const result = model.scoreListing({ ...completePet, ageMonths: 120, vaccinated: false, sterilized: false, healthComplete: false, photoCount: 0, hasVideo: false, descriptionWords: 0, feeRM: 1200, darkness: 1 });
  const allowed = new Set(['photos', 'video', 'description', 'health', 'vaccinated', 'sterilized', 'fee']);
  assert.ok(result.drivers.length > 0, 'poor listing should have practical improvements');
  assert.ok(result.drivers.length <= 4);
  for (let i = 0; i < result.drivers.length; i += 1) {
    const driver = result.drivers[i];
    assert.ok(allowed.has(driver.key));
    assert.ok(driver.expectedDrop > 0.5);
    if (i > 0) assert.ok(result.drivers[i - 1].expectedDrop >= driver.expectedDrop);
  }
});

test('fee counterfactual still lowers a fee above the RM500 feature cap', () => {
  const result = model.scoreListing({ ...completePet, photoCount: 8, hasVideo: true, descriptionWords: 150, feeRM: 1200 });
  assert.ok(result.drivers.some((driver) => driver.key === 'fee' && driver.expectedDrop > 0));
});

test('sponsor impact estimates 92% monthly retention within a 12-month window', () => {
  const result = model.sponsorMath(25, 'high');
  assert.equal(result.monthlyRetention, 0.92);
  assert.equal(result.expectedRetainedMonths, 7.9);
  assert.equal(result.effectiveAnnualRM, 395);
});

test('sponsor multiplier follows risk band and impact uses estimated retained months', () => {
  for (const [band, multiplier] of [['low', 1], ['medium', 1.5], ['high', 2]]) {
    const result = model.sponsorMath(25, band);
    assert.equal(result.multiplier, multiplier);
    assert.equal(result.effectiveMonthlyRM, 25 * multiplier);
    assert.equal(result.effectiveAnnualRM, Math.round(result.effectiveMonthlyRM * result.expectedRetainedMonths * 100) / 100);
  }
});

test('cost model uses the published assumptions and scales raised funds with users', () => {
  const result = model.costModel(1000);
  assert.deepEqual(result.per1000, { hostingRM: 2, inferenceRM: 0, totalRM: 2 });
  assert.equal(result.totalEstimatedRM, 2);
  assert.equal(result.estimatedMonthlyFundsRM, 500);
  assert.equal(result.estimatedAnnualFundsRM, 6000);
  assert.equal(model.costModel(2000).estimatedMonthlyFundsRM, 1000);
});

test('English and Bahasa Melayu dictionaries have identical keys', () => {
  assert.deepEqual(Object.keys(model.I18N.en).sort(), Object.keys(model.I18N.ms).sort());
});

test('every static UI string is present in both interface translations', () => {
  const app = fs.readFileSync(path.join(__dirname, '../app.js'), 'utf8');
  const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
  const dictionaries = app.match(/const I18N = \{\s*en: \{([\s\S]*?)\n    \},\s*ms: \{([\s\S]*?)\n    \}\s*\};/);
  assert.ok(dictionaries, 'app translation dictionaries are present');
  const getKeys = (source) => [...source.matchAll(/([A-Za-z][A-Za-z0-9]*):/g)].map((match) => match[1]).sort();
  assert.deepEqual(getKeys(dictionaries[1]), getKeys(dictionaries[2]));
  const translatedKeys = new Set(getKeys(dictionaries[1]));
  const pageKeys = [...html.matchAll(/data-i18n="([^"]+)"/g)].map((match) => match[1]);
  for (const key of pageKeys) assert.ok(translatedKeys.has(key), `missing static translation: ${key}`);
});

test('ranked sample queue is sorted by descending risk', () => {
  const ranked = model.rankQueue(model.samplePets);
  assert.equal(ranked.length, 6);
  for (let i = 1; i < ranked.length; i += 1) {
    assert.ok(ranked[i - 1].score.riskScore >= ranked[i].score.riskScore);
  }
});

test('model embeds exactly the coefficients exported by the trainer', () => {
  const trained = JSON.parse(fs.readFileSync(path.join(__dirname, '../notebook/coefficients.json'), 'utf8'));
  assert.deepEqual(model.FEATURE_NAMES, trained.featureNames);
  assert.deepEqual(model.COEFFICIENTS, trained.coefficients);
});
