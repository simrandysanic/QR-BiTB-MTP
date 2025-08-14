// app/qr.js
const qrcode = require("qrcode");
const fs = require("fs");
const path = require("path");

async function generateQRCode(url) {
  const qrPath = path.join(__dirname, "public/qrcodes");
  if (!fs.existsSync(qrPath)) fs.mkdirSync(qrPath, { recursive: true });
  const outFile = path.join(qrPath, "qrcode.png");
  await qrcode.toFile(outFile, url);
}

module.exports = { generateQRCode };
