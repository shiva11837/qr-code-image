const express = require('express');
const QRCode = require('qrcode');
const app = express();

// Serve a simple HTML form
app.get('/', (req, res) => {
  res.send(`
    <h2>QR Code Generator</h2>
    <form action="/qr" method="get">
      <input type="text" name="text" placeholder="Enter text or URL" required>
      <button type="submit">Generate</button>
    </form>
  `);
});

// Generate and display QR code
app.get('/qr', async (req, res) => {
  const text = req.query.text;
  if (!text) return res.send('Please provide ?text=yourdata');

  try {
    const qrImage = await QRCode.toDataURL(text);
    res.send(`
      <h2>QR Code for: ${text}</h2>
      <img src="${qrImage}" alt="QR Code">
      <br><a href="/">← Generate another</a>
    `);
  } catch (err) {
    console.error(err);
    res.status(500).send('Error generating QR code.');
  }
});

app.listen(3000, () => console.log('✅ Server running at http://localhost:3000'));
