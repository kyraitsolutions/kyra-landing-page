'use client';

import { useEffect, useState } from 'react';

type Msg = { from: 'user' | 'bot' | 'sys'; text: string };

const SCRIPT: Msg[] = [
  { from: 'user', text: 'Hi! Saw your ad. I need a website for my clinic 🙋' },
  { from: 'bot', text: "Hi 👋 I'm Kyra's assistant. Happy to help! Which city is your clinic in?" },
  { from: 'user', text: 'Noida. Want it live in 3 weeks' },
  { from: 'bot', text: 'Got it. What budget range works for you?\n1️⃣ Under ₹50k   2️⃣ ₹50k–1L   3️⃣ 1L+' },
  { from: 'user', text: '2' },
  { from: 'sys', text: '✓ Qualified · Assigned to Sales · Follow-up set for 10:30 AM' },
];

export default function ChatDemo() {
  const [shown, setShown] = useState(0);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setShown(SCRIPT.length);
      return;
    }
    let i = 0;
    let t: ReturnType<typeof setTimeout>;
    const step = () => {
      if (i >= SCRIPT.length) {
        t = setTimeout(() => {
          i = 0;
          setShown(0);
          t = setTimeout(step, 900);
        }, 4500);
        return;
      }
      const next = SCRIPT[i];
      const isBot = next.from === 'bot';
      setTyping(isBot);
      t = setTimeout(
        () => {
          setTyping(false);
          i += 1;
          setShown(i);
          t = setTimeout(step, next.from === 'user' ? 650 : 1100);
        },
        isBot ? 1100 : 750,
      );
    };
    t = setTimeout(step, 700);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="phone" role="img" aria-label="Illustration of an AI WhatsApp chatbot qualifying a lead and assigning it to sales">
      <div className="phone-top">
        <span className="avatar">K</span>
        <div>
          <b>Kyra AI Assistant</b>
          <small>{typing ? 'typing…' : 'online'}</small>
        </div>
      </div>
      <div className="phone-body">
        {SCRIPT.slice(0, shown).map((m, idx) => (
          <div key={idx} className={`bubble ${m.from}`}>
            {m.text.split('\n').map((l, j) => (
              <span key={j}>
                {l}
                <br />
              </span>
            ))}
          </div>
        ))}
        {typing && (
          <div className="bubble bot dots" aria-hidden="true">
            <i /> <i /> <i />
          </div>
        )}
      </div>
      <div className="phone-foot">Illustrative demo</div>
    </div>
  );
}
