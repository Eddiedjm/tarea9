
import nextConnect from 'next-connect';
import { getFootballNews } from '../../../services/football.service';

const handler = nextConnect();

handler.get(async (req, res) => {
  try {
    const news = await getFootballNews();
    res.status(200).json(news);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching football news', error: error.message });
  }
});

export default handler;
