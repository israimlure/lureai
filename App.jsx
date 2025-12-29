import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Phone, Server, Cpu, BarChart, Shield } from 'lucide-react';

// --- COMPONENTE DEL CHATBOT ---
const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'system', content: 'Hola, soy el agente de Lure AI. ¿En qué puedo ayudarte a automatizar tu empresa hoy?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;
    
    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInput('');
    setLoading(true);

    try {
      // NOTA: En producción, esta petición va a tu propio Backend para proteger la API Key.
      // Aquí simulamos la conexión directa para el ejemplo.
      const response = await fetch('/api/chat', { // Tu endpoint de backend
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg, history: messages })
      });
      
      const data = await response.json();
      setMessages(prev => [...prev, { role: 'system', content: data.reply }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'system', content: 'Lo siento, tuve un error de conexión.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg transition-all transform hover:scale-110"
        >
          <MessageCircle size={28} />
        </button>
      )}

      {isOpen && (
        <div className="bg-white w-80 md:w-96 h-[500px] rounded-2xl shadow-2xl flex flex-col border border-gray-200 overflow-hidden">
          {/* Header del Chat */}
          <div className="bg-blue-900 p-4 flex justify-between items-center text-white">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="font-semibold">Lure AI Agent</span>
            </div>
            <button onClick={() => setIsOpen(false)}><X size={20} /></button>
          </div>

          {/* Área de Mensajes */}
          <div className="flex-1 p-4 overflow-y-auto bg-gray-50">
            {messages.map((msg, idx) => (
              <div key={idx} className={`mb-3 flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-lg text-sm ${
                  msg.role === 'user' 
                    ? 'bg-blue-600 text-white rounded-br-none' 
                    : 'bg-white border border-gray-200 text-gray-800 rounded-bl-none shadow-sm'
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}
            {loading && <div className="text-gray-400 text-xs ml-2">Escribiendo...</div>}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 border-t bg-white flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Pregunta sobre nuestros servicios..."
              className="flex-1 border rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button onClick={sendMessage} disabled={loading} className="bg-blue-600 text-white p-2 rounded-full">
              <Send size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// --- COMPONENTE PRINCIPAL DE LA PÁGINA ---
function App() {
  const services = [
    { title: "Agentes Conversacionales", icon: <MessageCircle />, desc: "Atención al cliente y ventas automatizadas." },
    { title: "Integración Empresarial", icon: <Server />, desc: "Conexión con CRM, ERP y Bases de Datos." },
    { title: "Automatización de Flujos", icon: <Cpu />, desc: "Ejecución de procesos y acciones reales." },
    { title: "Análisis y Métricas", icon: <BarChart />, desc: "Dashboards de rendimiento y ROI." },
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      {/* Navbar */}
      <nav className="flex justify-between items-center p-6 max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold text-blue-900 tracking-tighter">LURE <span className="text-blue-500">AI</span></h1>
        <a href="tel:+525512345678" className="flex items-center gap-2 text-sm font-semibold text-blue-900 hover:text-blue-600 transition">
          <Phone size={18} /> +52 (55) 1234-5678
        </a>
      </nav>

      {/* Hero Section */}
      <header className="text-center py-20 px-4 bg-gradient-to-b from-blue-50 to-white">
        <h2 className="text-5xl md:text-6xl font-extrabold text-blue-950 mb-6">
          El futuro es <span className="text-blue-600">Autónomo</span>
        </h2>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10">
          Diseñamos, integramos y entrenamos Agentes de IA que transforman la operación de tu empresa.
        </p>
        <div className="flex justify-center gap-4">
          <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
            Cotizar Proyecto
          </button>
          <a href="tel:+525512345678" className="border border-blue-200 text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition">
            Llamar Ahora
          </a>
        </div>
      </header>

      {/* Services Grid */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <h3 className="text-3xl font-bold text-center mb-12">Nuestros Servicios</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((svc, i) => (
            <div key={i} className="p-6 border border-gray-100 rounded-xl shadow-lg hover:shadow-xl transition hover:-translate-y-1 bg-white">
              <div className="text-blue-600 mb-4">{svc.icon}</div>
              <h4 className="text-xl font-bold mb-2">{svc.title}</h4>
              <p className="text-gray-600 text-sm">{svc.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Chat Widget Integrado */}
      <ChatWidget />
    </div>
  );
}

export default App;