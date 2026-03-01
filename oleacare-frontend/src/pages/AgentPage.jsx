import { useState, useEffect, useRef } from 'react'
import { agentAPI } from '../api/client'
import { Send, Trash2, Wifi, WifiOff, Globe } from 'lucide-react'

const LANG_OPTIONS = [
    { code: 'ar', label: 'عربي', dir: 'rtl' },
    { code: 'fr', label: 'FR', dir: 'ltr' },
    { code: 'en', label: 'EN', dir: 'ltr' },
]

const SUGGESTIONS = {
    ar: ['ورقات الزيتون متاعي صفراء 🍂', 'وقتاش نحصد؟ 📅', 'كيفاش نوفر في الماء؟ 💧', 'pH التربة 5.2، شنوة المشكلة؟ 🧪'],
    fr: ['Mes feuilles sont jaunes 🍂', 'Quand récolter? 📅', 'Comment économiser l\'eau? 💧', 'pH sol 5.2, problème?'],
    en: ['My olive leaves are yellow 🍂', 'When should I harvest? 📅', 'How to save water? 💧', 'Soil pH 5.2 — is that OK?'],
}

function ChatBubble({ msg }) {
    const isUser = msg.role === 'user'
    return (
        <div style={{
            display: 'flex', gap: 10, maxWidth: '82%', animation: 'fadeUp .25s ease',
            alignSelf: isUser ? 'flex-end' : 'flex-start',
            flexDirection: isUser ? 'row-reverse' : 'row',
        }}>
            <div style={{
                width: 32, height: 32, borderRadius: '50%', flexShrink: 0,
                background: isUser ? 'rgba(66,165,245,0.2)' : 'rgba(168,230,163,0.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem'
            }}>
                {isUser ? '👨‍🌾' : '🤖'}
            </div>
            <div style={{
                padding: '11px 15px', borderRadius: 16, lineHeight: 1.65,
                whiteSpace: 'pre-wrap', wordBreak: 'break-word', fontSize: '0.9rem',
                ...(isUser
                    ? { background: 'linear-gradient(135deg,#1565c0,#1976d2)', color: '#fff', borderBottomRightRadius: 4 }
                    : { background: 'rgba(255,255,255,0.05)', color: 'var(--text-primary)', border: '1px solid var(--border)', borderBottomLeftRadius: 4 })
            }}>
                {msg.content}
                <div style={{ fontSize: '0.68rem', color: isUser ? 'rgba(255,255,255,0.55)' : 'var(--text-muted)', marginTop: 5 }}>
                    {new Date(msg.ts).toLocaleTimeString()}
                </div>
            </div>
        </div>
    )
}

function TypingIndicator() {
    return (
        <div style={{ display: 'flex', gap: 10, alignSelf: 'flex-start' }}>
            <div style={{
                width: 32, height: 32, borderRadius: '50%', background: 'rgba(168,230,163,0.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem'
            }}>🤖</div>
            <div style={{
                background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)',
                borderRadius: 16, borderBottomLeftRadius: 4, padding: '13px 18px', display: 'flex', gap: 5, alignItems: 'center'
            }}>
                {[0, 1, 2].map(i => (
                    <span key={i} style={{
                        width: 7, height: 7, borderRadius: '50%', background: 'var(--green-400)', display: 'block',
                        animation: `pulse 1.2s ${i * 0.2}s infinite`
                    }} />
                ))}
            </div>
        </div>
    )
}

export default function AgentPage() {
    const [messages, setMessages] = useState([
        {
            role: 'assistant', content:
                `مرحباً! أنا OleaBot 🌿

مساعدك الزراعي الذكي، مدعوم بـ DeepSeek AI.

يمكنني مساعدتك في:
🔍 تشخيص أمراض الزيتون
💧 نصائح السقي والري
📅 تحديد وقت الحصاد
💰 حساب الأرباح والتكاليف
🌱 تحليل صحة التربة

كيف يمكنني مساعدتك اليوم؟`, ts: Date.now()
        }
    ])
    const [input, setInput] = useState('')
    const [lang, setLang] = useState('ar')
    const [loading, setLoading] = useState(false)
    const [online, setOnline] = useState(true)
    const [showSuggestions, setShowSuggestions] = useState(true)
    const bottomRef = useRef(null)
    const inputRef = useRef(null)

    // Check agent status on mount
    useEffect(() => {
        agentAPI.status().then(() => setOnline(true)).catch(() => setOnline(false))
    }, [])

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [messages, loading])

    const sendMessage = async (text = input) => {
        const msg = text.trim()
        if (!msg || loading) return
        setInput('')
        setShowSuggestions(false)
        setMessages(prev => [...prev, { role: 'user', content: msg, ts: Date.now() }])
        setLoading(true)

        try {
            const res = await agentAPI.simpleChat({ message: msg, language: lang })
            const reply = res.data?.content || res.data?.message || 'No response received.'
            setMessages(prev => [...prev, { role: 'assistant', content: reply, ts: Date.now() }])
        } catch (err) {
            setMessages(prev => [...prev, {
                role: 'assistant',
                content: '❌ Connection error. Make sure the backend server is running on port 3000.',
                ts: Date.now()
            }])
            setOnline(false)
        } finally {
            setLoading(false)
            inputRef.current?.focus()
        }
    }

    const clearChat = () => {
        setMessages([{ role: 'assistant', content: 'محادثة جديدة! كيف يمكنني مساعدتك؟ 🌿', ts: Date.now() }])
        setShowSuggestions(true)
        agentAPI.clearHistory().catch(() => { })
    }

    const currentDir = LANG_OPTIONS.find(l => l.code === lang)?.dir || 'auto'

    return (
        <div className="page-body" style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - var(--header-h))' }}>

            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16, flexShrink: 0 }}>
                <div>
                    <h1 style={{ fontSize: '1.3rem', fontWeight: 700 }}>🤖 AI Virtual Agronomist</h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: 2 }}>
                        Powered by DeepSeek AI · Speaks Arabic, French, English
                    </p>
                </div>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    {/* Status indicator */}
                    <div style={{
                        display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.75rem',
                        color: online ? 'var(--green-400)' : 'var(--red)'
                    }}>
                        {online ? <Wifi size={14} /> : <WifiOff size={14} />}
                        {online ? 'Online' : 'Offline'}
                    </div>
                    {/* Language switcher */}
                    <div style={{ display: 'flex', gap: 4 }}>
                        {LANG_OPTIONS.map(l => (
                            <button key={l.code}
                                onClick={() => setLang(l.code)}
                                style={{
                                    padding: '4px 10px', borderRadius: 8, fontSize: '0.75rem', cursor: 'pointer',
                                    border: '1px solid',
                                    borderColor: lang === l.code ? 'var(--border-active)' : 'var(--border)',
                                    background: lang === l.code ? 'rgba(168,230,163,0.1)' : 'transparent',
                                    color: lang === l.code ? 'var(--green-200)' : 'var(--text-muted)',
                                    transition: 'all .2s'
                                }}
                            >
                                {l.label}
                            </button>
                        ))}
                    </div>
                    <button className="btn btn-ghost" onClick={clearChat} style={{ padding: '7px 12px', fontSize: '0.8rem' }}>
                        <Trash2 size={14} /> Clear
                    </button>
                </div>
            </div>

            {/* Chat window */}
            <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', padding: 0 }}>
                <div style={{
                    flex: 1, overflowY: 'auto', padding: '20px 20px 12px',
                    display: 'flex', flexDirection: 'column', gap: 14
                }}>
                    {messages.map((m, i) => <ChatBubble key={i} msg={m} />)}
                    {loading && <TypingIndicator />}
                    <div ref={bottomRef} />
                </div>

                {/* Suggestions */}
                {showSuggestions && (
                    <div style={{ padding: '0 16px 10px', display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                        {SUGGESTIONS[lang].map((s, i) => (
                            <button key={i}
                                onClick={() => sendMessage(s)}
                                style={{
                                    background: 'rgba(168,230,163,0.07)', border: '1px solid var(--border)',
                                    borderRadius: 20, padding: '5px 13px', fontSize: '0.78rem',
                                    color: 'var(--green-200)', cursor: 'pointer', fontFamily: 'var(--font-ar)',
                                    transition: 'all .2s'
                                }}
                                onMouseEnter={e => e.currentTarget.style.background = 'rgba(168,230,163,0.14)'}
                                onMouseLeave={e => e.currentTarget.style.background = 'rgba(168,230,163,0.07)'}
                            >
                                {s}
                            </button>
                        ))}
                    </div>
                )}

                {/* Input */}
                <div style={{ padding: '12px 16px', borderTop: '1px solid var(--border)', display: 'flex', gap: 10, alignItems: 'flex-end' }}>
                    <textarea
                        ref={inputRef}
                        className="input"
                        style={{
                            flex: 1, resize: 'none', minHeight: 44, maxHeight: 120, direction: currentDir,
                            fontFamily: lang === 'ar' ? 'var(--font-ar)' : 'var(--font-en)'
                        }}
                        placeholder={lang === 'ar' ? 'اكتب سؤالك هنا…' : lang === 'fr' ? 'Écrivez votre question…' : 'Type your question…'}
                        value={input}
                        rows={1}
                        onChange={e => { setInput(e.target.value); e.target.style.height = 'auto'; e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px' }}
                        onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage() } }}
                    />
                    <button
                        className="btn btn-primary"
                        style={{ width: 44, height: 44, padding: 0, justifyContent: 'center', flexShrink: 0 }}
                        disabled={loading || !input.trim()}
                        onClick={() => sendMessage()}
                    >
                        <Send size={16} />
                    </button>
                </div>
            </div>
        </div>
    )
}
