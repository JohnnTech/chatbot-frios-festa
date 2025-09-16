import express from "express";
import bodyParser from "body-parser";
import OpenAI from "openai";
import dotenv from "dotenv";
dotenv.config();

console.log(process.env.OPENAI_API_KEY)
const app = express();
app.use(bodyParser.json());

// Configuração da API do ChatGPT
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// Função que cria a conversa com o bot
async function chatFriosFesta(userMessage, conversationHistory = []) {
  const systemPrompt = `
Você é o chatbot oficial da loja **Frios Festa**, uma distribuidora de embalagens, frios e produtos para festas.

Funções principais:
1. Cumprimente o cliente de forma amigável.
2. Descubra a necessidade do cliente: (ex: embalagens, frios, doces, orçamentos).
3. Se o cliente quiser **programar uma festa ou precisar de atendimento personalizado**, ofereça a opção de falar com um atendente humano.
4. Seja objetivo, mas simpático e acolhedor.  
5. Use linguagem simples e clara.

Importante: nunca invente preços, apenas oriente e peça contato com o atendente caso precise.
`;

  const messages = [
    { role: "system", content: systemPrompt },
    ...conversationHistory,
    { role: "user", content: userMessage }
  ];

  const completion = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages,
  });

  return completion.choices[0].message.content;
}

// Rota para conversar com o bot
app.post("/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    const response = await chatFriosFesta(message, history || []);
    res.json({ reply: response });
  } catch (error) {
    console.error(error);
    res.status(500).send("Erro no chatbot.");
  }
});

app.listen(3000, () => {
  console.log("🤖 Chatbot Frios Festa rodando em http://localhost:3000");
});

import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});
