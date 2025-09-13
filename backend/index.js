import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import fetch from 'node-fetch';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// 🔑 API KEYS
const GROQ_API_KEY = process.env.GROQ_API_KEY;
if (!GROQ_API_KEY) {
  throw new Error('❌ Missing GROQ_API_KEY in environment variables');
}

// ✅ Groq API URL
const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";

// ✅ Supported Languages
const LANGUAGES = {
  english: 'English',
  hindi: 'Hindi',
  marathi: 'Marathi',
  tamil: 'Tamil',
  gujarati: 'Gujarati'
};

// ✅ Health check
app.get('/health', (req, res) => {
  console.log("📡 Health check called");
  res.json({ status: 'ok' });
});

// ✅ Shopify Chatbot Route
app.post('/shopify-chat', async (req, res) => {
  const { question } = req.body;
  console.log("👉 Shopify Chat Question:", question);

  if (!question) return res.status(400).json({ error: 'Missing question.' });

  try {
    const prompt = `You are a Shopify expert. Answer the following question in detail: "${question}"`;
    console.log("📝 Prompt Sent:", prompt);

    const groqRes = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${GROQ_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [{ role: "user", content: prompt }]
      })
    });

    const groqData = await groqRes.json();
    console.log("📩 Groq Raw Response:", groqData);

    if (!groqRes.ok || !groqData.choices) {
      return res.status(500).json({
        error: groqData.error?.message || 'Groq API error',
        details: groqData
      });
    }

    const answer = groqData.choices?.[0]?.message?.content || 'No response';
    console.log("✅ Final Answer:", answer);

    res.json({ answer });
  } catch (err) {
    console.error('❌ Backend error:', err);
    res.status(500).json({ error: err.message });
  }
});

// ✅ Prompt helper
function getPrompt(topic, language, type) {
  let lang = LANGUAGES[language] || 'English';
  if (type === 'blog') return `Generate an SEO-friendly blog post about "${topic}" in ${lang}.`;
  if (type === 'caption') return `Generate 5 catchy captions about "${topic}" in ${lang}.`;
  if (type === 'both') return `Generate an SEO-friendly blog post and 5 catchy captions about "${topic}" in ${lang}.`;
  return `Generate content about "${topic}" in ${lang}.`;
}

// ✅ Content Generation Route
app.post('/generate', async (req, res) => {
  const { topic, language, type } = req.body;
  console.log("👉 Generate Request:", { topic, language, type });

  if (!topic || !language || !type) {
    return res.status(400).json({ error: 'Missing required fields.' });
  }

  try {
    const prompt = getPrompt(topic, language, type);
    console.log("📝 Content Prompt:", prompt);

    const groqRes = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${GROQ_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [{ role: "user", content: prompt }]
      })
    });

    const groqData = await groqRes.json();
    console.log("📩 Groq Content Response:", groqData);

    if (!groqRes.ok || !groqData.choices) {
      return res.status(500).json({
        error: groqData.error?.message || 'Groq API error',
        details: groqData
      });
    }

    const text = groqData.choices?.[0]?.message?.content || '';
    console.log("📝 Raw Text:", text);

    let blog = null, captions = [];
    if (type === 'blog') blog = text;
    else if (type === 'caption') captions = text.split(/\n+/).map(c => c.trim()).filter(Boolean);
    else if (type === 'both') {
      const [blogPart, ...captionParts] = text.split(/Captions?:/i);
      blog = blogPart.trim();
      captions = captionParts.join('').split(/\n+/).map(c => c.trim()).filter(Boolean);
    }

    console.log("✅ Parsed Output:", { blog, captions });
    res.json({ blog, captions });
  } catch (err) {
    console.error('❌ Backend error:', err);
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Backend running on port ${PORT}`));
