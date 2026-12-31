import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateQuote,
  clampRooms,
  formatUSD,
  generateBookingReference,
  validateBookingForm,
  validateZipCode,
} from './pricing';

test('calculates standard one-time quote with zero discount', () => {
  const result = calculateQuote({
    serviceId: 'standard',
    bedrooms: 2,
    bathrooms: 1,
    frequencyId: 'one_time',
    addOns: [],
  });

  // $90 base + (2 * $25) + (1 * $30) = $170
  assert.equal(result.bedroomsTotal, 50);
  assert.equal(result.bathroomsTotal, 30);
  assert.equal(result.addOnsTotal, 0);
  assert.equal(result.subtotal, 170);
  assert.equal(result.discountAmount, 0);
  assert.equal(result.total, 170);
});

test('calculates deep clean bi-weekly quote with add-ons and 15% discount', () => {
  const result = calculateQuote({
    serviceId: 'deep',
    bedrooms: 3,
    bathrooms: 2,
    frequencyId: 'bi_weekly',
    addOns: ['fridge', 'oven', 'windows'],
  });

  // $150 base + $75 beds + $60 baths + ($30+$30+$45) = $390 subtotal
  // 15% off $390 = $58.50 -> $331.50 total
  assert.equal(result.subtotal, 390);
  assert.equal(result.discountAmount, 58.5);
  assert.equal(result.total, 331.5);
});

test('calculates move-in/out weekly quote with all add-ons and 20% discount', () => {
  const result = calculateQuote({
    serviceId: 'move',
    bedrooms: 4,
    bathrooms: 3,
    frequencyId: 'weekly',
    addOns: ['fridge', 'oven', 'windows', 'pet_hair'],
  });

  // $200 base + $100 beds + $90 baths + $130 add-ons = $520
  // 20% off $520 = $104 -> $416 total
  assert.equal(result.subtotal, 520);
  assert.equal(result.discountAmount, 104);
  assert.equal(result.total, 416);
});

test('applies 10% monthly discount and deduplicates add-ons', () => {
  const result = calculateQuote({
    serviceId: 'standard',
    bedrooms: 1,
    bathrooms: 1,
    frequencyId: 'monthly',
    addOns: ['pet_hair', 'pet_hair'],
  });

  // $90 + $25 + $30 + $25 = $170; 10% off = $17 -> $153
  assert.equal(result.addOnsTotal, 25);
  assert.equal(result.subtotal, 170);
  assert.equal(result.discountAmount, 17);
  assert.equal(result.total, 153);
});

test('clamps room counts within valid bounds', () => {
  assert.equal(clampRooms(0), 1);
  assert.equal(clampRooms(-3), 1);
  assert.equal(clampRooms(12), 8);
  assert.equal(clampRooms(3), 3);
});

test('formats USD cleanly with whole numbers and cents', () => {
  assert.equal(formatUSD(170), '$170');
  assert.equal(formatUSD(331.5), '$331.50');
  assert.equal(formatUSD(58.5), '$58.50');
});

test('validates zip codes accurately', () => {
  assert.equal(validateZipCode('').valid, false);
  assert.equal(validateZipCode('123').valid, false);
  assert.equal(validateZipCode('abcde').valid, false);

  const ok = validateZipCode(' 94107 ');
  assert.equal(ok.valid, true);
  assert.equal(ok.cleaned, '94107');
  assert.equal(ok.message, 'Great news! We serve your area.');
});

test('validates booking form required fields and formats', () => {
  const invalid = validateBookingForm({
    date: '',
    timeSlot: '',
    name: 'A',
    email: 'not-an-email',
    phone: '555',
    address: '123',
  });

  assert.ok(invalid.date);
  assert.ok(invalid.timeSlot);
  assert.ok(invalid.name);
  assert.ok(invalid.email);
  assert.ok(invalid.phone);
  assert.ok(invalid.address);

  const valid = validateBookingForm({
    date: '2026-12-31',
    timeSlot: '10:00 AM – 12:00 PM',
    name: 'Sarah Miller',
    email: 'sarah@example.com',
    phone: '(555) 234-5678',
    address: '420 Oak Avenue, Austin, TX 78701',
  });
  assert.deepEqual(valid, {});
});

test('generates properly formatted booking reference numbers', () => {
  const ref = generateBookingReference(123456);
  assert.match(ref, /^SP-\d{6}$/);
});
