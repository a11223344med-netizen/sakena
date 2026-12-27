// دالة Vercel: بتجيب آخر فيديوهات قناة يوتيوب عامة (من غير مفتاح)
module.exports = async (req, res) => {
  const q = String(req.query.url || '').trim();
  const h = { 'user-agent': 'Mozilla/5.0', 'accept-language': 'ar', cookie: 'CONSENT=YES+1' };
  try {
    let id = (q.match(/UC[\w-]{22}/) || [])[0];
    if (!id) {
      const u = new URL(q.startsWith('@') ? 'https://www.youtube.com/' + q : q);
      if (u.protocol !== 'https:' || !['youtube.com', 'www.youtube.com', 'm.youtube.com'].includes(u.hostname)) throw 0;
      const page = await (await fetch('https://www.youtube.com' + u.pathname, { headers: h })).text();
      id = (page.match(/"externalId":"(UC[\w-]{22})"/) || page.match(/channel_id=(UC[\w-]{22})/) || [])[1];
    }
    if (!id) throw 0;
    const xml = await (await fetch('https://www.youtube.com/feeds/videos.xml?channel_id=' + id, { headers: h })).text();
    const dec = s => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
    const videos = xml.split('<entry>').slice(1).map(e => ({
      v: (e.match(/<yt:videoId>([\w-]{11})</) || [])[1],
      t: dec((e.match(/<title>([^<]*)</) || [])[1] || ''),
      at: Date.parse((e.match(/<published>([^<]+)</) || [])[1])
    })).filter(x => x.v);
    res.status(200).json({ id, name: dec((xml.match(/<title>([^<]*)</) || [])[1] || id), videos });
  } catch (e) { res.status(400).json({ error: 'bad channel' }); }
};
