import { GoogleGenerativeAI } from "@google/generative-ai";

// Inicializar Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { message, history } = req.body;

  // Contexto del negocio (Los 8 servicios que definimos)
  const context = `
    Eres el asistente de Lure AI. Ofrecemos: 
    1. Agentes Conversacionales. 2. Integración CRM/ERP. 3. Automatización. 
    4. Fine-tuning de modelos. 5. Soporte 24/7. 6. Métricas. 
    7. Mantenimiento. 8. Consultoría.
    Responde de forma concisa y profesional.
  `;

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    
    // Unimos el contexto con el mensaje del usuario
    const chat = model.startChat({
      history: [
        {
          role: "user",
          parts: [{ text: context }],
        },
        {
          role: "model",
          parts: [{ text: "Entendido. Soy el agente de Lure AI. ¿En qué puedo ayudar?" }],
        },
      ],
    });

    const result = await chat.sendMessage(message);
    const response = await result.response;
    const text = response.text();

    res.status(200).json({ reply: text });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error procesando la solicitud con IA' });
  }
}