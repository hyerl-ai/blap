export default async function handler(req, res) {
  const target = 'https://cis-comunity.gamer.gd' + req.url;
  
  try {
    const response = await fetch(target);
    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: 'Proxy failed' });
  }
}
