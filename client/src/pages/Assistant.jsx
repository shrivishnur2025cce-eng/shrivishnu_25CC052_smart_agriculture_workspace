import { useState } from 'react';
import { Bot, Send, Sparkles, Sprout, Droplets, Bug } from 'lucide-react';
import { askAssistant } from '../services/api';

const starters = [
  { icon: Sprout, title: 'Crop care', question: 'How can I take care of my crops?' },
  { icon: Droplets, title: 'Watering', question: 'Give me basic irrigation tips.' },
  { icon: Bug, title: 'Pest check', question: 'What should I do if I notice pests?' }
];

export default function Assistant() {
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState([{ role: 'assistant', text: 'Vanakkam! I am your FarmWorks helper. Ask me about basic crop care, watering, soil health or common pest-prevention steps.' }]);
  const [loading, setLoading] = useState(false);

  async function send(text = question) {
    const clean = text.trim();
    if (!clean || loading) return;
    setMessages(current => [...current, { role: 'user', text: clean }]);
    setQuestion('');
    setLoading(true);
    try {
      const result = await askAssistant(clean);
      setMessages(current => [...current, { role: 'assistant', text: result.answer }]);
    } catch {
      setMessages(current => [...current, { role: 'assistant', text: 'I could not reach the server. Please check that the backend is running on port 5000.' }]);
    } finally {
      setLoading(false);
    }
  }

  return <section className="page-stack"><div className="page-intro"><div><h1>AI Farming Assistant</h1><p>Ask simple questions and explore farming tips.</p></div><span className="demo-chip"><Sparkles size={14} /> RULE-BASED DEMO</span></div>
    <div className="assistant-layout"><div className="chat-panel"><div className="chat-header"><div className="assistant-avatar"><Bot size={21} /></div><div><strong>FarmWorks Assistant</strong><small><i /> Ready to help</small></div><span className="demo-chip">DEMO</span></div>
      <div className="chat-messages">{messages.map((message, index) => <div className={`message ${message.role}`} key={index}><div className="message-avatar">{message.role === 'assistant' ? <Bot size={16} /> : 'You'}</div><p>{message.text}</p></div>)}{loading && <div className="typing">Preparing a suggestion...</div>}</div>
      <form className="chat-input" onSubmit={e => { e.preventDefault(); send(); }}><input value={question} onChange={e => setQuestion(e.target.value)} placeholder="Ask about crop care, watering..." /><button className="send-button" disabled={loading}><Send size={17} /></button></form>
    </div><aside className="suggestion-panel"><div className="suggestion-heading"><Sparkles size={18} /><h3>Try asking</h3></div><p>Choose a topic to start a conversation.</p>{starters.map(({ icon: Icon, title, question: prompt }) => <button className="starter-card" key={title} onClick={() => send(prompt)}><span><Icon size={17} /></span><div><strong>{title}</strong><small>{prompt}</small></div></button>)}<div className="disclaimer">Suggestions are general learning tips. For crop disease, pesticide use and local decisions, consult an agriculture officer.</div></aside></div>
  </section>;
}
