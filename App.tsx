/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Newspaper, 
  BookOpen, 
  MessageSquare, 
  PenTool, 
  Home, 
  Menu, 
  X, 
  Send, 
  PlusCircle, 
  Image as ImageIcon,
  ChevronRight,
  Search,
  User,
  Calendar,
  Sparkles
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { NewsItem, ChatMessage } from './types';
import { INITIAL_NEWS, OPINION_ARTICLES } from './constants';

// --- AI Consultant Component ---
const AIConsultant = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: '¡Hola! Soy Nicole Celestino, tu consultora de Lengua Española. ¿En qué puedo ayudarte hoy? Puedo explicarte temas, corregir tus textos o responder dudas de gramática.' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      // Usamos import.meta.env que es el estándar de Vite para producción
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY;
      
      if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
        throw new Error("API Key no configurada");
      }

      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: userMsg,
        config: {
          systemInstruction: "Eres Nicole Celestino, una experta en Lengua Española para estudiantes de 3ro de secundaria. Responde de forma sencilla, educativa y amable. Puedes corregir textos, explicar gramática, ortografía y literatura.",
        },
      });

      const aiText = response.text || "Lo siento, tuve un problema al procesar tu duda. ¿Podrías repetirla?";
      setMessages(prev => [...prev, { role: 'model', text: aiText }]);
    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "Hubo un error de conexión. Por favor, inténtalo de nuevo más tarde." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[600px] bg-white border border-gray-200 rounded-2xl shadow-xl overflow-hidden">
      <div className="bg-blue-600 p-4 text-white flex items-center gap-3">
        <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
          <Sparkles className="w-6 h-6" />
        </div>
        <div>
          <h3 className="font-bold">Nicole Celestino</h3>
          <p className="text-xs text-blue-100">Consultora de Lengua Española</p>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
              msg.role === 'user' 
                ? 'bg-blue-600 text-white rounded-tr-none' 
                : 'bg-white text-gray-800 border border-gray-200 rounded-tl-none shadow-sm'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white p-3 rounded-2xl border border-gray-200 rounded-tl-none shadow-sm flex gap-1">
              <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce"></span>
              <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce [animation-delay:0.4s]"></span>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-gray-100 bg-white flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Escribe tu duda aquí..."
          className="flex-1 bg-gray-100 border-none rounded-full px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <button 
          onClick={handleSend}
          disabled={isLoading}
          className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition-colors disabled:opacity-50"
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

// --- Main App Component ---
export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [news, setNews] = useState<NewsItem[]>(INITIAL_NEWS);
  const [selectedArticle, setSelectedArticle] = useState<NewsItem | null>(null);

  // Form state
  const [formTitle, setFormTitle] = useState('');
  const [formContent, setFormContent] = useState('');
  const [formAuthor, setFormAuthor] = useState('');
  const [formImage, setFormImage] = useState('https://picsum.photos/seed/news/800/600');

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    const newItem: NewsItem = {
      id: Date.now().toString(),
      title: formTitle,
      author: formAuthor,
      date: new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }),
      category: 'Noticia',
      summary: formContent.substring(0, 100) + '...',
      content: formContent,
      image: formImage
    };
    setNews([newItem, ...news]);
    setFormTitle('');
    setFormContent('');
    setFormAuthor('');
    setActiveTab('news');
  };

  const renderContent = () => {
    if (selectedArticle) {
      return (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto py-12 px-4"
        >
          <button 
            onClick={() => setSelectedArticle(null)}
            className="mb-8 text-blue-600 flex items-center gap-2 hover:underline"
          >
            ← Volver al periódico
          </button>
          <img 
            src={selectedArticle.image} 
            alt={selectedArticle.title}
            className="w-full h-[400px] object-cover rounded-3xl mb-8 shadow-lg"
            referrerPolicy="no-referrer"
          />
          <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-medium">
              {selectedArticle.category}
            </span>
            <span className="flex items-center gap-1"><User className="w-4 h-4" /> {selectedArticle.author}</span>
            <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {selectedArticle.date}</span>
          </div>
          <h1 className="text-4xl font-serif font-bold mb-6 text-gray-900 leading-tight">
            {selectedArticle.title}
          </h1>
          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed font-serif">
            {selectedArticle.content.split('\n').map((p, i) => (
              <p key={i} className="mb-4">{p}</p>
            ))}
          </div>
        </motion.div>
      );
    }

    switch (activeTab) {
      case 'home':
        return (
          <div className="space-y-16 py-8">
            {/* Hero Section */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 px-4">
              <div className="lg:col-span-8 group cursor-pointer" onClick={() => setSelectedArticle(news[0])}>
                <div className="relative overflow-hidden rounded-3xl aspect-[16/9]">
                  <img 
                    src={news[0].image} 
                    alt={news[0].title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
                    <span className="text-blue-400 font-bold uppercase tracking-widest text-sm mb-2">Destacado</span>
                    <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight">
                      {news[0].title}
                    </h2>
                    <p className="text-gray-200 text-lg max-w-2xl line-clamp-2">
                      {news[0].summary}
                    </p>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-4 space-y-6">
                <h3 className="text-xl font-bold border-b-2 border-black pb-2 flex items-center gap-2">
                  <Newspaper className="w-5 h-5" /> Últimas Noticias
                </h3>
                {news.slice(1, 4).map((item) => (
                  <div 
                    key={item.id} 
                    className="flex gap-4 group cursor-pointer"
                    onClick={() => setSelectedArticle(item)}
                  >
                    <img 
                      src={item.image} 
                      className="w-24 h-24 object-cover rounded-xl flex-shrink-0" 
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                        {item.title}
                      </h4>
                      <p className="text-xs text-gray-500 mt-1">{item.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Opinion Section */}
            <section className="bg-gray-50 py-12 px-4">
              <div className="max-w-7xl mx-auto">
                <h3 className="text-2xl font-serif font-bold mb-8 text-center">Artículos de Opinión</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {OPINION_ARTICLES.map((article) => (
                    <div 
                      key={article.id}
                      className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer"
                      onClick={() => setSelectedArticle(article)}
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center font-bold text-gray-600">
                          {article.author[0]}
                        </div>
                        <div>
                          <p className="font-bold text-sm">{article.author}</p>
                          <p className="text-xs text-gray-500">{article.date}</p>
                        </div>
                      </div>
                      <h4 className="text-xl font-serif font-bold mb-3">{article.title}</h4>
                      <p className="text-gray-600 text-sm line-clamp-3 mb-4">{article.summary}</p>
                      <span className="text-blue-600 text-sm font-bold flex items-center gap-1">
                        Leer opinión <ChevronRight className="w-4 h-4" />
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        );
      case 'news':
        return (
          <div className="max-w-7xl mx-auto py-12 px-4">
            <h2 className="text-3xl font-serif font-bold mb-8 border-b-2 border-black pb-4">Todas las Noticias</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {news.map((item) => (
                <div 
                  key={item.id} 
                  className="group cursor-pointer"
                  onClick={() => setSelectedArticle(item)}
                >
                  <div className="relative overflow-hidden rounded-2xl aspect-video mb-4">
                    <img 
                      src={item.image} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                      {item.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-serif font-bold mb-2 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-2 mb-3">{item.summary}</p>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>Por {item.author}</span>
                    <span>{item.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'learning':
        return (
          <div className="max-w-4xl mx-auto py-12 px-4 space-y-12">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-serif font-bold mb-4">Centro de Aprendizaje</h2>
              <p className="text-gray-600">Domina los conceptos clave de la Lengua Española de forma sencilla.</p>
            </div>
            
            <div className="grid gap-8">
              <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-blue-100 text-blue-600 rounded-2xl">
                    <PenTool className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold">El Artículo de Opinión</h3>
                </div>
                <p className="text-gray-700 mb-4">
                  Es un texto argumentativo en el que el autor expresa su punto de vista sobre un tema de actualidad. 
                  Su objetivo es convencer o hacer reflexionar al lector.
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-600 text-sm">
                  <li><strong>Tesis:</strong> La idea que se defiende.</li>
                  <li><strong>Argumentos:</strong> Razones que apoyan la tesis.</li>
                  <li><strong>Conclusión:</strong> Resumen o refuerzo de la postura.</li>
                </ul>
              </div>

              <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-red-100 text-red-600 rounded-2xl">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold">La Idea Principal</h3>
                </div>
                <p className="text-gray-700 mb-4">
                  Es el mensaje más importante que el autor quiere transmitir en un párrafo o texto completo. 
                  Sin ella, el texto no tendría sentido.
                </p>
                <div className="bg-gray-50 p-4 rounded-xl border-l-4 border-red-400 italic text-sm text-gray-600">
                  Tip: Para encontrarla, pregúntate "¿Qué es lo más importante que se dice sobre el tema?".
                </div>
              </div>
            </div>
          </div>
        );
      case 'ai':
        return (
          <div className="max-w-4xl mx-auto py-12 px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-serif font-bold mb-4">Consultorio de IA</h2>
              <p className="text-gray-600">Resuelve tus dudas al instante con Nicole Celestino.</p>
            </div>
            <AIConsultant />
          </div>
        );
      case 'publish':
        return (
          <div className="max-w-2xl mx-auto py-12 px-4">
            <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-xl">
              <h2 className="text-3xl font-serif font-bold mb-8 flex items-center gap-3">
                <PlusCircle className="w-8 h-8 text-blue-600" /> Publicar Noticia
              </h2>
              <form onSubmit={handlePublish} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Título de la noticia</label>
                  <input 
                    type="text" 
                    required
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    placeholder="Ej: Nuevas reglas de acentuación"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Autor</label>
                  <input 
                    type="text" 
                    required
                    value={formAuthor}
                    onChange={(e) => setFormAuthor(e.target.value)}
                    placeholder="Tu nombre completo"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Contenido</label>
                  <textarea 
                    required
                    rows={6}
                    value={formContent}
                    onChange={(e) => setFormContent(e.target.value)}
                    placeholder="Redacta tu artículo aquí..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
                  ></textarea>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Imagen (URL)</label>
                  <div className="flex gap-2">
                    <input 
                      type="url" 
                      value={formImage}
                      onChange={(e) => setFormImage(e.target.value)}
                      className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    />
                    <div className="bg-gray-100 p-3 rounded-xl">
                      <ImageIcon className="w-6 h-6 text-gray-400" />
                    </div>
                  </div>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 active:scale-[0.98]"
                >
                  Publicar en el Periódico
                </button>
              </form>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Header */}
      <header className="border-b border-gray-200 sticky top-0 bg-white/80 backdrop-blur-md z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            <div 
              className="flex items-center gap-2 cursor-pointer group"
              onClick={() => { setActiveTab('home'); setSelectedArticle(null); }}
            >
              <div className="bg-black text-white p-2 rounded-lg group-hover:bg-blue-600 transition-colors">
                <Newspaper className="w-6 h-6" />
              </div>
              <h1 className="text-2xl font-serif font-black tracking-tighter uppercase">
                El Lenguaje <span className="text-blue-600">al Día</span>
              </h1>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {[
                { id: 'home', label: 'Inicio', icon: Home },
                { id: 'news', label: 'Noticias', icon: Newspaper },
                { id: 'learning', label: 'Aprendizaje', icon: BookOpen },
                { id: 'ai', label: 'Consultorio IA', icon: Sparkles },
                { id: 'publish', label: 'Publicar', icon: PlusCircle },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => { setActiveTab(item.id); setSelectedArticle(null); }}
                  className={`flex items-center gap-2 text-sm font-bold transition-colors ${
                    activeTab === item.id ? 'text-blue-600' : 'text-gray-500 hover:text-black'
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <Search className="w-5 h-5" />
              </button>
              <button 
                className="md:hidden p-2 hover:bg-gray-100 rounded-full transition-colors"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden border-t border-gray-100 bg-white overflow-hidden"
            >
              <div className="p-4 space-y-2">
                {[
                  { id: 'home', label: 'Inicio', icon: Home },
                  { id: 'news', label: 'Noticias', icon: Newspaper },
                  { id: 'learning', label: 'Aprendizaje', icon: BookOpen },
                  { id: 'ai', label: 'Consultorio IA', icon: Sparkles },
                  { id: 'publish', label: 'Publicar', icon: PlusCircle },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => { setActiveTab(item.id); setIsMenuOpen(false); setSelectedArticle(null); }}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl text-sm font-bold ${
                      activeTab === item.id ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    {item.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="min-h-[calc(100vh-160px)]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab + (selectedArticle?.id || '')}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <h2 className="text-2xl font-serif font-black tracking-tighter uppercase mb-6">
                El Lenguaje <span className="text-blue-400">al Día</span>
              </h2>
              <p className="text-gray-400 text-sm leading-relaxed">
                Tu periódico digital educativo para dominar la Lengua Española. 
                Creado para estudiantes de 3ro de secundaria que buscan aprender de forma moderna y dinámica.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-gray-500">Secciones</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="hover:text-white cursor-pointer transition-colors" onClick={() => setActiveTab('news')}>Noticias</li>
                <li className="hover:text-white cursor-pointer transition-colors" onClick={() => setActiveTab('learning')}>Aprendizaje</li>
                <li className="hover:text-white cursor-pointer transition-colors" onClick={() => setActiveTab('ai')}>Consultorio IA</li>
                <li className="hover:text-white cursor-pointer transition-colors" onClick={() => setActiveTab('publish')}>Publicar</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-gray-500">Créditos</h4>
              <p className="text-sm text-gray-400">Asignatura: Lengua Española</p>
              <p className="text-sm text-gray-400">Nivel: 3ro Secundaria</p>
              <p className="text-sm text-gray-400 mt-4">© 2024 El Lenguaje al Día. Todos los derechos reservados.</p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
            <p>Diseñado con fines educativos</p>
            <div className="flex gap-6">
              <span>Privacidad</span>
              <span>Términos</span>
              <span>Contacto</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
