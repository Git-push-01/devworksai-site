import { useState } from 'react';
import { buttonClass } from '../lib/button';
import '../chat.css';

const examples = [
  {
    question: 'How would the assistant handle an inspection-readiness question?',
    response:
      'Illustrative response: identify the applicable procedure, check the relevant source, and ask a qualified reviewer to verify the answer before responding.',
  },
  {
    question: 'What if important details are missing?',
    response:
      'Illustrative response: note the missing context and ask the reviewer to gather it before drawing a conclusion.',
  },
  {
    question: 'How should a potential safety issue be handled?',
    response:
      'Illustrative response: document the concern and escalate it to the responsible pharmacovigilance team under its approved procedures.',
  },
];

export default function MockPharmaChat() {
  const [selected, setSelected] = useState<(typeof examples)[number] | null>(null);

  return (
    <div className="chat" aria-label="Inspection readiness assistant mock demo">
      <div className="chat-head label">
        <span className="chat-dot" /> Inspection readiness assistant <span className="chat-demo">MOCK DEMO</span>
      </div>
      <div className="chat-log" role="log" aria-live="polite">
        <div className="chat-msg chat-bot">
          <div className="chat-bubble">
            Choose one example to see a simulated exchange. These are fixed examples, not AI-generated answers.
          </div>
        </div>
        {selected && (
          <>
            <div className="chat-msg chat-user"><div className="chat-bubble">{selected.question}</div></div>
            <div className="chat-msg chat-bot"><div className="chat-bubble">{selected.response}</div></div>
          </>
        )}
      </div>
      {!selected ? (
        <div className="chat-suggestions">
          {examples.map((example) => (
            <button type="button" key={example.question} onClick={() => setSelected(example)}>
              {example.question}
            </button>
          ))}
        </div>
      ) : (
        <div className="chat-meta">
          <button type="button" className={buttonClass('outline', 'sm')} onClick={() => setSelected(null)}>
            Restart demo
          </button>
        </div>
      )}
      <p className="chat-disclaimer">
        Mock demonstration only. No API is called and nothing is saved. Not medical, legal, or regulatory advice.
        Do not enter patient, personal, or confidential information.
      </p>
    </div>
  );
}
