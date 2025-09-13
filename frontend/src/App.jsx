import React, { useState } from 'react';
import { Fragment } from 'react';

const LANGUAGES = [
  { value: 'english', label: 'English' },
  { value: 'hindi', label: 'Hindi' },
  { value: 'marathi', label: 'Marathi' },
  { value: 'tamil', label: 'Tamil' },
  { value: 'gujarati', label: 'Gujarati' },
];

const TYPES = [
  { value: 'blog', label: 'Generate Blog' },
  { value: 'caption', label: 'Generate Caption' },
  { value: 'both', label: 'Both' },
];

function App() {
  // Tab state
  const [activeTab, setActiveTab] = useState('blogger');
  // Shopify chatbot state
  const [shopifyQuestion, setShopifyQuestion] = useState('');
  const [shopifyAnswer, setShopifyAnswer] = useState('');
  const [shopifyLoading, setShopifyLoading] = useState(false);
  const [shopifyError, setShopifyError] = useState('');
  const [shopifyMedia, setShopifyMedia] = useState({ images: [], videos: [] });

  const shopifyResponseRef = React.useRef(null);
  const handleShopifyChat = async () => {
    setShopifyLoading(true);
    setShopifyError('');
    setShopifyAnswer('');
    setShopifyMedia({ images: [], videos: [] });
    try {
      const res = await fetch('http://localhost:5000/shopify-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: shopifyQuestion })
      });
      const data = await res.json();
      if (data.error) setShopifyError(data.error);
      else {
        setShopifyAnswer(data.answer);
        setShopifyMedia({ images: data.images || [], videos: data.videos || [] });
      }
    } catch (err) {
      setShopifyError('Failed to connect to backend.');
    }
    setShopifyLoading(false);
    setTimeout(() => {
      if (shopifyResponseRef.current) {
        shopifyResponseRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 100);
  };
  const [topic, setTopic] = useState('');
  const [language, setLanguage] = useState('english');
  const [type, setType] = useState('blog');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState({ blog: '', captions: [] });
  const [error, setError] = useState('');

  const bloggerResponseRef = React.useRef(null);
  const [bloggerMedia, setBloggerMedia] = useState({ images: [], videos: [] });
  const handleGenerate = async () => {
    setLoading(true);
    setError('');
    setResult({ blog: '', captions: [] });
    setBloggerMedia({ images: [], videos: [] });
    try {
      const res = await fetch('http://localhost:5000/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, language, type })
      });
      const data = await res.json();
      if (data.error) setError(data.error);
      else {
        setResult({ blog: data.blog || '', captions: data.captions || [] });
        setBloggerMedia({ images: data.images || [], videos: data.videos || [] });
      }
    } catch (err) {
      setError('Failed to connect to backend.');
    }
    setLoading(false);
    setTimeout(() => {
      if (bloggerResponseRef.current) {
        bloggerResponseRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 100);
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-green-100 flex flex-col items-center justify-center p-4 gap-8">
      <h1 className="text-4xl font-extrabold text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-500 to-green-600 tracking-tight animate-fade-in drop-shadow-lg flex items-center justify-center gap-3">
        <svg className="h-10 w-10 text-blue-500 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
        Ask Anything: AI Shopify & Blogger Assistant
      </h1>
      {/* Tabs */}
      <div className="flex justify-center mb-6">
        <button className={`px-6 py-2 rounded-t-lg font-semibold transition-colors duration-200 border-b-2 ${activeTab === 'blogger' ? 'bg-blue-100 border-blue-500 text-blue-700' : 'bg-white border-transparent text-gray-500'}`} onClick={() => setActiveTab('blogger')}>Blogger</button>
        <button className={`px-6 py-2 rounded-t-lg font-semibold transition-colors duration-200 border-b-2 ${activeTab === 'shopify' ? 'bg-green-100 border-green-500 text-green-700' : 'bg-white border-transparent text-gray-500'}`} onClick={() => setActiveTab('shopify')}>Shopify</button>
      </div>
      <div className="w-full max-w-3xl mx-auto">
        {activeTab === 'blogger' && (
          <div className="bg-white bg-opacity-90 rounded-3xl shadow-2xl p-8 border-2 border-blue-200 animate-slide-up relative overflow-hidden">
            <div className="absolute -top-8 -right-8 opacity-20 pointer-events-none">
              <svg width="120" height="120" viewBox="0 0 120 120" fill="none"><circle cx="60" cy="60" r="60" fill="#3B82F6" /></svg>
            </div>
            <h2 className="text-2xl font-bold mb-4 text-blue-700 text-center animate-fade-in flex items-center gap-2">
              <svg className="h-6 w-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 21V7a2 2 0 00-2-2H6a2 2 0 00-2 2v14" /></svg>
              Blogger Assistant
            </h2>
            <div className="mb-4">
              <label className="block mb-2 font-medium">Topic/Keyword</label>
              <input
                type="text"
                className="w-full border-2 border-blue-300 rounded px-3 py-2 focus:ring focus:ring-blue-200 transition-shadow duration-200 focus:shadow-lg bg-blue-50"
                value={topic}
                onChange={e => setTopic(e.target.value)}
                placeholder="Enter topic..."
              />
            </div>
            <div className="mb-4">
              <label className="block mb-2 font-medium">Language</label>
              <select
                className="w-full border-2 border-blue-300 rounded px-3 py-2 focus:ring focus:ring-blue-200 transition-shadow duration-200 focus:shadow-lg bg-blue-50"
                value={language}
                onChange={e => setLanguage(e.target.value)}
              >
                {LANGUAGES.map(lang => (
                  <option key={lang.value} value={lang.value}>{lang.label}</option>
                ))}
              </select>
            </div>
            <div className="mb-4">
              <label className="block mb-2 font-medium">Options</label>
              <div className="flex gap-4">
                {TYPES.map(opt => (
                  <label key={opt.value} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="type"
                      value={opt.value}
                      checked={type === opt.value}
                      onChange={e => setType(e.target.value)}
                    />
                    {opt.label}
                  </label>
                ))}
              </div>
            </div>
            <button
              className="w-full bg-gradient-to-r from-blue-500 to-blue-700 text-white py-2 rounded font-semibold hover:from-blue-600 hover:to-blue-800 transition-transform duration-200 hover:scale-105 shadow-lg"
              onClick={handleGenerate}
              disabled={loading || !topic}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /></svg>
                  Generating...
                </span>
              ) : 'Generate'}
            </button>
            {error && <div className="mt-4 text-red-600 animate-fade-in">{error}</div>}
            <div className="mt-6" ref={bloggerResponseRef}>
              {result.blog && (
                <div className="mb-4 animate-fade-in">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-blue-700 flex items-center gap-1"><svg className="h-4 w-4 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 21V7a2 2 0 00-2-2H6a2 2 0 00-2 2v14" /></svg>Blog Output</span>
                    <button
                      className="text-blue-600 underline text-sm"
                      onClick={() => handleCopy(result.blog)}
                    >Copy</button>
                  </div>
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-3 rounded-xl whitespace-pre-line border-2 border-blue-200 animate-slide-up shadow-md">{result.blog}</div>
                </div>
              )}
              {result.captions.length > 0 && (
                <div className="animate-fade-in">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-blue-700 flex items-center gap-1"><svg className="h-4 w-4 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 21V7a2 2 0 00-2-2H6a2 2 0 00-2 2v14" /></svg>Captions</span>
                    <button
                      className="text-blue-600 underline text-sm"
                      onClick={() => handleCopy(result.captions.join('\n'))}
                    >Copy All</button>
                  </div>
                  <ul className="list-disc pl-5">
                    {result.captions.map((caption, idx) => (
                      <li key={idx} className="mb-2 flex justify-between items-center animate-slide-up">
                        <span>{caption}</span>
                        <button
                          className="ml-2 text-blue-600 underline text-xs"
                          onClick={() => handleCopy(caption)}
                        >Copy</button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {/* Blogger Media Suggestions */}
              {(bloggerMedia.images.length > 0 || bloggerMedia.videos.length > 0) && (
                <div className="mt-6 animate-fade-in">
                  <div className="font-semibold mb-2 text-blue-700">Suggested Media</div>
                  <div className="flex flex-wrap gap-4">
                    {bloggerMedia.images.map((img, idx) => (
                      <a key={idx} href={img} target="_blank" rel="noopener noreferrer" className="block w-32 h-20 rounded overflow-hidden shadow border border-blue-200">
                        <img src={img} alt="Suggested" className="object-cover w-full h-full" />
                      </a>
                    ))}
                    {bloggerMedia.videos.map((vid, idx) => (
                      <a key={idx} href={vid} target="_blank" rel="noopener noreferrer" className="block w-32 h-20 rounded overflow-hidden shadow border border-blue-200 bg-black flex items-center justify-center">
                        <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-6.518-3.651A1 1 0 007 8.618v6.764a1 1 0 001.234.97l6.518-1.868A1 1 0 0016 13.382V10.618a1 1 0 00-1.248-.45z" /></svg>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
        {activeTab === 'shopify' && (
          <div className="bg-gradient-to-br from-green-50 via-white to-green-200 rounded-3xl shadow-2xl p-8 border-2 border-green-200 animate-slide-up relative overflow-hidden">
            <div className="absolute -top-8 -left-8 opacity-20 pointer-events-none">
              <svg width="120" height="120" viewBox="0 0 120 120" fill="none"><circle cx="60" cy="60" r="60" fill="#22C55E" /></svg>
            </div>
            <h2 className="text-2xl font-bold mb-4 text-green-700 text-center animate-fade-in flex items-center gap-2">
              <svg className="h-6 w-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V5a2 2 0 00-2-2H6a2 2 0 00-2 2v14a2 2 0 002 2h8a2 2 0 002-2v-6" /></svg>
              Shopify Assistant
            </h2>
            <div className="mb-4">
              <label className="block mb-2 font-medium">Ask anything about Shopify</label>
              <input
                type="text"
                className="w-full border-2 border-green-300 rounded px-3 py-2 focus:ring focus:ring-green-200 transition-shadow duration-200 focus:shadow-lg bg-green-50"
                value={shopifyQuestion}
                onChange={e => setShopifyQuestion(e.target.value)}
                placeholder="Type your Shopify question..."
              />
            </div>
            <button
              className="w-full bg-gradient-to-r from-green-500 to-green-700 text-white py-2 rounded font-semibold hover:from-green-600 hover:to-green-800 transition-transform duration-200 hover:scale-105 shadow-lg"
              onClick={handleShopifyChat}
              disabled={shopifyLoading || !shopifyQuestion}
            >
              {shopifyLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /></svg>
                  Getting answer...
                </span>
              ) : 'Ask Shopify'}
            </button>
            {shopifyError && <div className="mt-4 text-red-600 animate-fade-in">{shopifyError}</div>}
            {shopifyAnswer && (
              <div className="mt-6 flex flex-col gap-2 animate-fade-in" ref={shopifyResponseRef}>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-green-700 flex items-center gap-1"><svg className="h-4 w-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V5a2 2 0 00-2-2H6a2 2 0 00-2 2v14a2 2 0 002 2h8a2 2 0 002-2v-6" /></svg>Shopify Answer</span>
                  <button
                    className="text-green-600 underline text-sm"
                    onClick={() => navigator.clipboard.writeText(shopifyAnswer)}
                  >Copy</button>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-green-100 p-3 rounded-xl border-2 border-green-300 text-gray-900 whitespace-pre-line shadow-md animate-slide-up">{shopifyAnswer}</div>
                {/* Shopify Media Suggestions */}
                {(shopifyMedia.images.length > 0 || shopifyMedia.videos.length > 0) && (
                  <div className="mt-6 animate-fade-in">
                    <div className="font-semibold mb-2 text-green-700">Suggested Media</div>
                    <div className="flex flex-wrap gap-4">
                      {shopifyMedia.images.map((img, idx) => (
                        <a key={idx} href={img} target="_blank" rel="noopener noreferrer" className="block w-32 h-20 rounded overflow-hidden shadow border border-green-200">
                          <img src={img} alt="Suggested" className="object-cover w-full h-full" />
                        </a>
                      ))}
                      {shopifyMedia.videos.map((vid, idx) => (
                        <a key={idx} href={vid} target="_blank" rel="noopener noreferrer" className="block w-32 h-20 rounded overflow-hidden shadow border border-green-200 bg-black flex items-center justify-center">
                          <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-6.518-3.651A1 1 0 007 8.618v6.764a1 1 0 001.234.97l6.518-1.868A1 1 0 0016 13.382V10.618a1 1 0 00-1.248-.45z" /></svg>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
      {/* Animations CSS */}
      <style>{`
        .animate-fade-in {
          animation: fadeIn 0.8s ease;
        }
        .animate-slide-up {
          animation: slideUp 0.7s cubic-bezier(.17,.67,.83,.67);
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { transform: translateY(30px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

export default App;
