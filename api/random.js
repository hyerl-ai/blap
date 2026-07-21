export default async function handler(req, res) {
  const { key, folder } = req.query;

  if (!key || !folder) {
    return res.status(400).json({ error: 'Missing parameters' });
  }

  const targetUrl = `https://cis-comunity.gamer.gd/api/random.php?key=${key}&folder=${folder}`;

  try {
    const response = await fetch(targetUrl);
    const data = await response.json();
    
    // Header CORS wajib ada biar bisa diakses dari browser manapun
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'application/json');
    
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ error: 'Proxy failed' });
  }
}
