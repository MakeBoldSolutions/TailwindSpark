import React, { useEffect, useRef, useState, type FormEvent } from 'react';
import { SafeMarkdown } from '../components/SafeMarkdown';
import { useSignalR } from '../hooks/useSignalR';
import type { AIVariant, SignalRConnectionStatus } from '../types/chat-api';
import { formatMessageTime, SIGNALR_CONFIG } from '../types/chat-api';

interface ChatInterfaceProps {
  variant: AIVariant;
  onBack: () => void;
}

const statusColors: Record<SignalRConnectionStatus, string> = {
  connected: 'bg-success',
  connecting: 'bg-warning animate-pulse',
  reconnecting: 'bg-warning animate-pulse',
  disconnected: 'bg-error',
  disconnecting: 'bg-border',
};

/**
 * Renders the interactive chat view for a selected AI variant.
 *
 * @param props - Chat interface props
 * @param props.variant - Selected AI variant definition
 * @param props.onBack - Callback used to return to the variant list
 * @returns Chat interface UI
 */
const ChatInterface: React.FC<ChatInterfaceProps> = ({ variant, onBack }): React.JSX.Element => {
  const {
    messages,
    connectionStatus,
    isAssistantTyping,
    connectionError,
    sendMessage,
    clearMessages,
  } = useSignalR(variant);
  const [input, setInput] = useState('');
  const [showNamePrompt, setShowNamePrompt] = useState(() => {
    return !localStorage.getItem(SIGNALR_CONFIG.USER_NAME_KEY);
  });
  const [nameInput, setNameInput] = useState('');
  const endRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isAssistantTyping]);

  useEffect(() => {
    if (showNamePrompt) {
      nameInputRef.current?.focus();
    }
  }, [showNamePrompt]);

  const handleNameSubmit = (e: FormEvent) => {
    e.preventDefault();
    const name = nameInput.trim() || SIGNALR_CONFIG.DEFAULT_USER_NAME;
    localStorage.setItem(SIGNALR_CONFIG.USER_NAME_KEY, name);
    setShowNamePrompt(false);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (input.trim() && connectionStatus === 'connected') {
      sendMessage(input.trim());
      setInput('');
    }
  };

  if (showNamePrompt) {
    return (
      <div className="border-border bg-surface flex h-[600px] flex-col items-center justify-center rounded-lg border p-8 shadow-sm">
        <h3 className="text-text mb-2 text-xl font-semibold">Welcome to AI Chat</h3>
        <p className="text-text-muted mb-6 text-sm">Enter your name to get started</p>
        <form onSubmit={handleNameSubmit} className="flex w-full max-w-sm gap-2">
          <input
            ref={nameInputRef}
            type="text"
            value={nameInput}
            onChange={e => setNameInput(e.target.value)}
            placeholder="Your name..."
            maxLength={50}
            className="border-border bg-surface text-text placeholder:text-text-muted focus:border-brand focus:ring-brand/30 flex-1 rounded-lg border px-4 py-2 text-sm focus:ring-2 focus:outline-none"
            aria-label="Your display name"
          />
          <button
            type="submit"
            className="rounded-control shadow-button bg-[var(--button-primary-bg)] px-5 py-2 text-sm font-medium text-[var(--button-primary-fg)] transition hover:bg-[var(--button-primary-bg-hover)]"
          >
            Continue
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="border-border bg-surface flex h-[600px] flex-col rounded-lg border shadow-sm">
      {/* Header */}
      <div className="border-border flex items-center justify-between border-b px-4 py-3">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="text-text-muted hover:bg-surface-alt hover:text-text rounded-md px-2 py-1 text-sm transition"
            aria-label="Back to variant selection"
          >
            ← Back
          </button>
          <div>
            <h3 className="text-text font-semibold">{variant.name}</h3>
            <div className="text-text-muted flex items-center gap-1.5 text-xs">
              <span
                className={`inline-block h-2 w-2 rounded-full ${statusColors[connectionStatus]}`}
              />
              {connectionStatus}
            </div>
          </div>
        </div>
        <button
          onClick={clearMessages}
          className="text-text-muted hover:bg-surface-alt hover:text-text rounded-md px-3 py-1 text-xs transition"
        >
          Clear
        </button>
      </div>

      {/* Error */}
      {connectionError && (
        <div className="border-destructive/30 bg-destructive/5 text-destructive border-b px-4 py-2 text-sm">
          {connectionError}
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        {messages.length === 0 && (
          <p className="text-text-muted py-8 text-center text-sm">
            Send a message to start chatting with {variant.name}
          </p>
        )}
        {messages.map(msg => (
          <div
            key={msg.id}
            className={`mb-4 flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-lg px-4 py-2.5 ${
                msg.role === 'user'
                  ? 'rounded-control shadow-button bg-[var(--button-primary-bg)] text-[var(--button-primary-fg)]'
                  : 'bg-surface-alt text-text'
              }`}
            >
              {msg.role === 'assistant' ? (
                <div className="prose prose-sm dark:prose-invert max-w-none text-sm [&>ol]:my-1 [&>p]:my-1 [&>ul]:my-1">
                  <SafeMarkdown>{msg.content || (msg.streaming ? '...' : '')}</SafeMarkdown>
                </div>
              ) : (
                <p className="text-sm whitespace-pre-wrap">{msg.content || ''}</p>
              )}
              <span className="mt-1 block text-right text-xs opacity-60">
                {formatMessageTime(msg.timestamp)}
              </span>
            </div>
          </div>
        ))}
        {isAssistantTyping && (
          <div className="mb-4 flex justify-start">
            <div className="bg-surface-alt rounded-lg px-4 py-2.5">
              <span className="text-text-muted text-sm">Typing...</span>
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="border-border flex gap-2 border-t px-4 py-3">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          maxLength={SIGNALR_CONFIG.MAX_MESSAGE_LENGTH}
          placeholder={connectionStatus === 'connected' ? 'Type your message...' : 'Connecting...'}
          disabled={connectionStatus !== 'connected'}
          className="border-border bg-surface text-text placeholder:text-text-muted focus:border-brand focus:ring-brand/30 flex-1 rounded-lg border px-4 py-2 text-sm focus:ring-2 focus:outline-none disabled:opacity-50"
          aria-label="Chat message"
        />
        <button
          type="submit"
          disabled={connectionStatus !== 'connected' || !input.trim()}
          className="rounded-control shadow-button bg-[var(--button-primary-bg)] px-5 py-2 text-sm font-medium text-[var(--button-primary-fg)] transition hover:bg-[var(--button-primary-bg-hover)] disabled:opacity-50"
        >
          Send
        </button>
      </form>
    </div>
  );
};

export default ChatInterface;
