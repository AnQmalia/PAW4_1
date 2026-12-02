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


//TODO3


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});