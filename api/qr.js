export default function handler(req, res) {
  const { url } = req.query;
  const qr = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(url)}`;
  res.json({ qr });
}
