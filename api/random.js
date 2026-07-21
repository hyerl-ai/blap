export default async function handler(req, res) {
  // Ambil parameter dari URL Vercel
  const { key, folder } = req.query;

  if (!key || !folder) {
    return res.status(400).json({ error: 'Key dan Folder wajib diisi' });
  }

  // Target asli di InfinityFree
  const targetUrl = `https://cis-comunity.gamer.gd/api/random.php?key=${key}&folder=${folder}`;

  try {
    // Vercel akan request ke InfinityFree di belakang layar
    const response = await fetch(targetUrl);
    const data = await response.json();

    // Set header biar browser izinkan akses dari mana saja (CORS)
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'application/json');

    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ error: 'Gagal mengambil data dari server' });
  }
}
