import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY, // Vercel側で設定するので直接書かない
});

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'POSTのみ対応しています' });
  }

  try {
    const { system, userPrompt } = req.body; // フロント側で組み立てたシステムプロンプト・ユーザープロンプト

    const message = await anthropic.messages.create({
      model: 'claude-haiku-4-5', // コストを抑えたい場合はHaikuを指定
      max_tokens: 1300,
      system,
      messages: [
        { role: 'user', content: userPrompt },
      ],
    });

    const resultText = message.content[0].text;
    res.status(200).json({ result: resultText });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: '生成に失敗しました' });
  }
}
