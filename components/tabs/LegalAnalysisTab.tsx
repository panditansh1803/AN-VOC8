import React, { useState, useRef, useEffect, useCallback } from 'react';
import type { Chat } from '@google/genai';
import { geminiService } from '../../services/geminiService';
import { ChatMessage, Source } from '../../types';
import { SendIcon, UserIcon, BrainIcon, LinkIcon } from '../common/Icons';
import { Spinner } from '../common/Spinner';

const LegalAnalysisTab: React.FC = () => {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const chatRef = useRef<Chat | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Initialize the chat session
        chatRef.current = geminiService.startChat();
        setMessages([
            {
                id: 'init',
                role: 'model',
                content: "Hello! I'm AN-VOC8, your AI legal assistant. How can I help you with your legal analysis needs today? You can ask me about case law, legal concepts, or specific statutes.",
            }
        ]);
    }, []);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSubmit = useCallback(async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading || !chatRef.current) return;
        
        const userMessage: ChatMessage = { id: Date.now().toString(), role: 'user', content: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);
        setError(null);
        
        let fullResponse = '';
        const modelMessageId = (Date.now() + 1).toString();

        try {
            // FIX: Use sendMessageStream for a streaming response, as per best practices for chat.
            const stream = await chatRef.current.sendMessageStream({ message: input });

            // Initialize model message
            setMessages(prev => [...prev, { id: modelMessageId, role: 'model', content: '' }]);

            for await (const chunk of stream) {
                fullResponse += chunk.text;
                // Update the streaming message in place
                setMessages(prev => prev.map(msg => 
                    msg.id === modelMessageId ? { ...msg, content: fullResponse } : msg
                ));
            }

        } catch (err) {
            console.error(err);
            setError('Sorry, I encountered an error. Please try again.');
            // remove placeholder if stream fails
            setMessages(prev => prev.filter(msg => msg.id !== modelMessageId));
        } finally {
            setIsLoading(false);
        }
    }, [input, isLoading]);

    return (
        <div className="flex flex-col h-full max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-4 text-light">Legal AI Chat Analysis</h2>
            <div className="flex-grow bg-secondary rounded-lg shadow-lg flex flex-col overflow-hidden">
                <div className="flex-grow p-4 space-y-4 overflow-y-auto">
                    {messages.map((msg) => (
                        <Message key={msg.id} message={msg} />
                    ))}
                    {isLoading && messages[messages.length - 1]?.role === 'user' && (
                        <div className="flex items-start gap-3">
                            <BrainIcon className="h-8 w-8 text-accent flex-shrink-0" />
                            <div className="bg-primary/50 px-4 py-3 rounded-lg flex items-center">
                                <Spinner className="h-5 w-5 text-accent" />
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
                {error && <div className="m-4 bg-red-500/20 text-red-300 p-3 rounded-lg text-sm">{error}</div>}
                <form onSubmit={handleSubmit} className="p-4 border-t border-slate-600 flex items-center gap-3">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask a legal question..."
                        className="flex-grow bg-primary border border-slate-600 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-accent"
                        disabled={isLoading}
                    />
                    <button type="submit" disabled={isLoading || !input.trim()} className="bg-accent p-3 rounded-lg text-primary hover:bg-accent/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                        <SendIcon className="h-6 w-6" />
                    </button>
                </form>
            </div>
        </div>
    );
};

const Message: React.FC<{ message: ChatMessage }> = ({ message }) => {
    const isModel = message.role === 'model';
    return (
        <div className={`flex items-start gap-3 ${isModel ? '' : 'justify-end'}`}>
            {isModel && <BrainIcon className="h-8 w-8 text-accent flex-shrink-0" />}
            <div className={`flex flex-col ${isModel ? 'items-start' : 'items-end'}`}>
              <div className={`max-w-2xl px-4 py-3 rounded-lg ${
                  isModel
                      ? 'bg-primary/50 text-dark-text'
                      : 'bg-accent/80 text-primary'
              }`}>
                  <p className="whitespace-pre-wrap">{message.content}</p>
              </div>
              {message.sources && message.sources.length > 0 && (
                  <div className="mt-2 space-y-1">
                      <h4 className="text-xs font-semibold text-slate-400">Sources:</h4>
                      <ul className="flex flex-wrap gap-2">
                          {message.sources.map((source, index) => (
                              <li key={index} className="bg-primary/50 px-2 py-1 rounded-md text-xs">
                                  <a href={source.uri} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-sky-400 hover:underline">
                                      <LinkIcon className="h-3 w-3 flex-shrink-0" />
                                      <span className="truncate max-w-xs">{source.title || source.uri}</span>
                                  </a>
                              </li>
                          ))}
                      </ul>
                  </div>
              )}
            </div>
            {!isModel && <UserIcon className="h-8 w-8 text-slate-400 flex-shrink-0" />}
        </div>
    );
};

export default LegalAnalysisTab;
