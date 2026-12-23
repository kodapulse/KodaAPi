export default async function handler(req, res) {
  const { url } = req.query;

  if (!url || !url.startsWith("https://api.franime.fr/")) {
    return res.status(400).json({ error: "Invalid url" });
  }

  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
        "Referer": "https://franime.fr/",
        "Origin": "https://franime.fr"
      }
    });

    const data = await response.text();
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.status(response.status).send(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
