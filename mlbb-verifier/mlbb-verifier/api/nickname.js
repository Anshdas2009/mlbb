export default async function handler(req, res) {
  const { id, zone } = req.query;

  if (!id || !zone) {
    return res.status(400).json({ error: "Missing ID or zone parameter" });
  }

  try {
    const response = await fetch(https://api.isan.eu.org/nickname/ml?id=${id}&zone=${zone});
    const data = await response.json();
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.status(200).json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch MLBB nickname" });
  }
}