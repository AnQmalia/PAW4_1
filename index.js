'use strict';

import express from 'express';

const app = express();

// define endpoint for exercise 1 here
app.get('/math/circle/:r', (req, res) => {
  //TODO1
  const radius = Number(req.params.r);

  if (!Number.isFinite(radius) || radius < 0) {
    return res.status(400).json({
      error: 'Radius must be a non-negative number',
    });
  }

  const area = Math.PI * radius ** 2;
  const circumference = 2 * Math.PI * radius;

  return res.json({
    area: area.toFixed(2),
    circumference: circumference.toFixed(2),
  });
});

//TODO2
app.get('/math/rectangle/:width/:height', (req, res) => {
  const width = Number(req.params.width);
  const height = Number(req.params.height);

  if (
    !Number.isFinite(width) ||
    width < 0 ||
    !Number.isFinite(height) ||
    height < 0
  ) {
    return res.status(400).json({
      error: 'Width and height must be non-negative numbers',
    });
  }

  const area = width * height;
  const perimeter = 2 * (width + height);

  return res.json({
    area,
    perimeter,
  });
});

//TODO3
app.get('/math/power/:base/:exponent', (req, res) => {
  const base = Number(req.params.base);
  const exponent = Number(req.params.exponent);

  if (!Number.isFinite(base) || !Number.isFinite(exponent)) {
    return res.status(400).json({
      error: 'Invalid input',
    });
  }

  const result = Math.pow(base, exponent);

  if (req.query.root === 'true') {
    if (base < 0) {
      return res.status(400).json({
        error: 'Invalid input',
      });
    }

    const root = Math.sqrt(base);
    return res.json({
      result,
      root,
    });
  }

  return res.json({
    result,
  });
});

function isPrimeNumber(num) {
  if (!Number.isInteger(num) || num <= 1) {
    return false;
  }
  if (num === 2) {
    return true;
  }
  if (num % 2 === 0) {
    return false;
  }

  const limit = Math.floor(Math.sqrt(num));
  for (let divisor = 3; divisor <= limit; divisor += 2) {
    if (num % divisor === 0) {
      return false;
    }
  }
  return true;
}

app.get('/math/isprime/:n', (req, res) => {
  const raw = req.params.n.trim();

  if (!/^-?\d+$/.test(raw)) {
    return res.status(400).json({
      error: 'Invalid input',
    });
  }

  const n = Number(raw);
  if (!Number.isSafeInteger(n)) {
    return res.status(400).json({
      error: 'Invalid input',
    });
  }

  return res.json({
    number: n,
    isPrime: isPrimeNumber(n),
  });
});

function gcd(a, b) {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const temp = y;
    y = x % y;
    x = temp;
  }
  return x;
}

function lcm(a, b) {
  if (a === 0 || b === 0) {
    return 0;
  }
  return Math.abs(a * b) / gcd(a, b);
}

app.get('/math/gcdlcm/:a/:b', (req, res) => {
  const rawA = req.params.a.trim();
  const rawB = req.params.b.trim();

  if (!/^-?\d+$/.test(rawA) || !/^-?\d+$/.test(rawB)) {
    return res.status(400).json({
      error: 'Invalid input',
    });
  }

  const a = Number(rawA);
  const b = Number(rawB);

  if (!Number.isSafeInteger(a) || !Number.isSafeInteger(b) || a <= 0 || b <= 0) {
    return res.status(400).json({
      error: 'Invalid input',
    });
  }

  return res.json({
    gcd: gcd(a, b),
    lcm: lcm(a, b),
  });
});

app.get('/math/average', (req, res) => {
  const rawNums = req.query.nums;

  if (typeof rawNums !== 'string' || rawNums.trim() === '') {
    return res.status(400).json({
      error: 'Invalid input',
    });
  }

  const parts = rawNums.split(',').map((item) => item.trim());
  if (parts.some((item) => item === '')) {
    return res.status(400).json({
      error: 'Invalid input',
    });
  }

  const numbers = parts.map(Number);
  if (numbers.some((num) => !Number.isFinite(num) || num <= 0)) {
    return res.status(400).json({
      error: 'Invalid input',
    });
  }

  const count = numbers.length;
  const arithmetic = numbers.reduce((acc, val) => acc + val, 0) / count;
  const geometric = Math.pow(
    numbers.reduce((acc, val) => acc * val, 1),
    1 / count
  );
  const harmonic =
    count / numbers.reduce((acc, val) => acc + 1 / val, 0);

  return res.json({
    arithmetic,
    geometric,
    harmonic,
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});