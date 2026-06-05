import snapinsta from 'snapinsta';

export default async function handler(req, res) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET');

    const { url } = req.query;

    if (!url) {
        return res.status(400).json({ error: "URL missing hai boss" });
    }

    try {
        const videoData = await snapinsta(url);
        
        let downloadUrl = null;
        if (videoData && videoData.url) {
            downloadUrl = videoData.url;
        } else if (Array.isArray(videoData) && videoData[0]?.url) {
            downloadUrl = videoData[0].url;
        } else if (typeof videoData === 'string') {
            downloadUrl = videoData;
        }

        if (downloadUrl) {
            return res.status(200).json({ url: downloadUrl });
        } else {
            return res.status(404).json({ error: "No download link extracted" });
        }
    } catch (error) {
        return res.status(500).json({ error: "Extraction fail ho gayi: " + error.message });
    }
}
