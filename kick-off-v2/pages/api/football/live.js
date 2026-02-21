
import nextConnect from 'next-connect';
import { getLiveScores } from '../../../services/football.service';

const handler = nextConnect();

handler.get(async (req, res) => {
  try {
    const scores = await getLiveScores();
    res.status(200).json(scores);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching live scores', error: error.message });
  }
});

export default handler;
