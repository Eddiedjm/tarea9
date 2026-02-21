
import nextConnect from 'next-connect';
import { getRecentMatches } from '../../../services/football.service';

const handler = nextConnect();

handler.get(async (req, res) => {
  try {
    const matches = await getRecentMatches();
    res.status(200).json(matches);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching recent matches', error: error.message });
  }
});

export default handler;
