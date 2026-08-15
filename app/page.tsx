"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import ChatInput from "./components/ChatInput";
import ChatMessages from "./components/ChatMessages";
import ClearChatButton from "./components/ClearChatButton";
import GlideBackground from "./components/GlideBackground";
import HomeButton from "./components/HomeButton";
import SuggestedPrompts from "./components/SuggestedPrompts";
import { chips } from "./data/sections";
import { useChat } from "./hooks/useChat";
import { HOME_SUGGESTED_PROMPTS } from "./lib/chat";

export default function Home() {
  const [avatarError, setAvatarError] = useState(false);
  const [showHero, setShowHero] = useState(true);
  const {
    messages,
    input,
    setInput,
    isLoading,
    sendMessage,
    clearChat,
    messagesEndRef,
    inputRef,
    hydrated,
  } = useChat({ section: "home" });

  const isChatActive = (messages.length > 0 || isLoading) && !showHero;

  function handleSend(text?: string) {
    setShowHero(false);
    void sendMessage(text);
  }

  function handleClear() {
    clearChat();
    setShowHero(true);
  }

  if (!hydrated) {
    return (
      <>
        <GlideBackground />
        <div className="page-wrapper" />
      </>
    );
  }

  if (isChatActive) {
    return (
      <>
        <GlideBackground />
        <HomeButton onClick={() => setShowHero(true)} />
        <ClearChatButton onClick={handleClear} disabled={isLoading} />

        <div className="chat-page home-chat-page">
          <ChatMessages
            messages={messages}
            messagesEndRef={messagesEndRef}
            isLoading={isLoading}
            className="chat-messages home-chat-messages"
          />

          <ChatInput
            value={input}
            onChange={setInput}
            onSubmit={() => handleSend()}
            placeholder="Ask me anything..."
            ariaLabel="Ask Om Nayak anything"
            disabled={isLoading}
            inputRef={inputRef}
          />
        </div>
      </>
    );
  }

  return (
    <>
      <GlideBackground />

      <div className="page-wrapper">
        <section className="hero">
          <p className="hero-greeting">Hey, I&apos;m Om Nayak 👋</p>

          <h1 className="hero-title">Software Development Enthusiast</h1>

          {!avatarError && (
            <Image
              className="avatar-img"
              src="/avatarbgr.png"
              alt="Om Nayak"
              width={260}
              height={260}
              priority
              onError={() => setAvatarError(true)}
            />
          )}

          <ChatInput
            value={input}
            onChange={setInput}
            onSubmit={() => handleSend()}
            placeholder="Ask me anything..."
            ariaLabel="Ask Om Nayak anything"
            disabled={isLoading}
            inputRef={inputRef}
            className="ask-bar"
          />

          <SuggestedPrompts
            prompts={HOME_SUGGESTED_PROMPTS}
            onSelect={handleSend}
            disabled={isLoading}
          />

          <nav aria-label="Portfolio sections">
            <div className="nav-chips">
              {chips.map((chip) => (
                <Link
                  key={chip.label}
                  href={`/${chip.slug}`}
                  className="chip"
                  id={`chip-${chip.label.toLowerCase()}`}
                >
                  <span className="chip-icon">{chip.icon}</span>
                  {chip.label}
                </Link>
              ))}
            </div>
          </nav>
        </section>

        <footer className="site-footer">
          Made with ❤️ by Om Nayak · {new Date().getFullYear()}
        </footer>
      </div>
    </>
  );
}
