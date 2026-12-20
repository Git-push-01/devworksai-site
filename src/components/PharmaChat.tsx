import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { MAX_QUESTION, type Answer, type ENUMS } from '../../worker/src/contract';
import { buttonClass } from '../lib/button';
import '../chat.css';

const API_URL = import.meta.env.VITE_CHAT_API_URL as string | undefined;
const TURNSTILE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined;

interface Message {
  id: number;
  from: 'bot' | 'user';
  text?: string;
  answer?: Answer;
}

interface TurnstileApi {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  reset: (id?: string) => void;
  remove: (id: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

// Keyed by the worker's enum, so a new requirement_status is a compile error here.
const STATUS_LABEL: Record<(typeof ENUMS.requirement_status)[number], { text: string; tone: string }> = {
  required: { text: 'Required by regulation', tone: 'warn' },
  expected_by_guidance: { text: 'Expected by guidance', tone: 'info' },
  not_required: { text: 'Not required per sources', tone: 'ok' }, // .chat-tag's default colour
  not_found_in_sources: { text: 'Not found in sources', tone: 'neutral' },
  depends: { text: 'Depends on facts', tone: 'neutral' },
};

const GREETING: Message = {
  id: 0,
  from: 'bot',
  text:
    'Ask whether a process is required under FDA postmarketing (ICSR) rules or ICH guidelines, or for clinical-trial safety reporting. ' +
    'I answer from verified FDA and ICH sources, cite them, and draft a response you can give the inspector.',
};

const SUGGESTIONS = [
  'The inspector asks why we do not send 15-day reports for serious but expected events. Is that required?',
  'Are literature cases required to be reported to FDA within 15 days, and with what attachment?',
  'In a clinical trial, when is a 7-day report required instead of 15 days?',
];

let turnstileScript: Promise<void> | null = null;

// Loads the Turnstile script once per page, however many times the widget mounts.
function loadTurnstile(): Promise<void> {
  if (window.turnstile) return Promise.resolve();
  turnstileScript ??= new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => {
      turnstileScript = null;
      reject(new Error('turnstile failed to load'));
    };
    document.head.appendChild(s);
  });
  return turnstileScript;
}

function useTurnstile(container: React.RefObject<HTMLDivElement | null>) {
  const [token, setToken] = useState('');
  const widgetId = useRef<string>('');

  useEffect(() => {
    if (!TURNSTILE_KEY) return;
    let cancelled = false;

    loadTurnstile()
      .then(() => {
        if (cancelled || !container.current || !window.turnstile || widgetId.current) return;
        widgetId.current = window.turnstile.render(container.current, {
          sitekey: TURNSTILE_KEY,
          callback: (t: string) => setToken(t),
          'expired-callback': () => setToken(''),
          'error-callback': () => setToken(''),
        });
      })
      .catch(() => setToken(''));
    return () => {
      cancelled = true;
      if (widgetId.current) window.turnstile?.remove(widgetId.current);
      widgetId.current = '';
    };
  }, [container]);

  const reset = useCallback(() => {
    setToken('');
    if (widgetId.current) window.turnstile?.reset(widgetId.current);
  }, []);

  return { token, reset };
}

const PROGRAM_LABEL: Record<Answer['program'], string> = {
  postmarketing: 'postmarketing',
  clinical_trial: 'clinical trial',
  both: 'both',
  unclear: 'unclear',
};

// Answers never change once they arrive, so typing in the box doesn't re-render the log.
const AnswerCard = memo(function AnswerCard({ a }: { a: Answer }) {
  const [copied, setCopied] = useState(false);
  const copiedTimer = useRef(0);
  useEffect(() => () => window.clearTimeout(copiedTimer.current), []);
  const status = STATUS_LABEL[a.requirement_status];

  if (a.status === 'out_of_scope') {
    return <div className="chat-bubble">{a.bottom_line}</div>;
  }

  if (a.status === 'needs_context') {
    return (
      <div className="chat-bubble">
        <p>{a.bottom_line}</p>
        <p>
          <strong>To answer accurately, I need a bit more context:</strong>
        </p>
        <ul className="chat-list">
          {a.clarifying_questions.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ul>
        <p className="chat-soc">
          If your demo quota allows, reply with the details. Otherwise, try again after the quota resets.
        </p>
      </div>
    );
  }

  return (
    <div className="chat-card">
      <div className="chat-row">
        {status && <span className={`chat-tag chat-tag-${status.tone}`}>{status.text}</span>}
        <span className="chat-tag chat-tag-neutral">{PROGRAM_LABEL[a.program]}</span>
        <span className="chat-tag" title={a.verification.issues_found.join(' • ')}>
          Verified{a.verification.verdict === 'corrected' ? ' (corrected)' : ''} · {a.verification.confidence} confidence
        </span>
      </div>

      <p className="chat-bottom display">{a.bottom_line}</p>
      <p>{a.explanation}</p>

      {a.suggested_inspector_response && (
        <div className="chat-suggested">
          <div className="chat-suggested-head">
            <strong>Suggested response to the inspector</strong>
            <button
              type="button"
              onClick={() => {
                void navigator.clipboard.writeText(a.suggested_inspector_response).then(() => {
                  setCopied(true);
                  window.clearTimeout(copiedTimer.current);
                  copiedTimer.current = window.setTimeout(() => setCopied(false), 1500);
                });
              }}
            >
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <p>“{a.suggested_inspector_response}”</p>
        </div>
      )}

      {a.citations.length > 0 && (
        <div className="chat-section">
          <strong>Sources</strong>
          <ol className="chat-list">
            {a.citations.map((c, i) => (
              <li key={`${c.id}-${i}`}>
                <a href={c.url} target="_blank" rel="noopener noreferrer">
                  {c.title}
                </a>{' '}
                <span className="chat-soc">{c.locator}</span>
                <div className="chat-soc">{c.support}</div>
              </li>
            ))}
          </ol>
        </div>
      )}

      {a.follow_up_actions.length > 0 && (
        <div className="chat-section">
          <strong>Before you respond</strong>
          <ul className="chat-list">
            {a.follow_up_actions.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      )}

      {a.caveats.length > 0 && (
        <div className="chat-missing">
          {a.caveats.map((c) => (
            <div key={c}>⚠ {c}</div>
          ))}
        </div>
      )}
    </div>
  );
});

export default function PharmaChat() {
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [quota, setQuota] = useState<{ remaining: number; limit?: number } | null>(null);
  const [pending, setPending] = useState<{ question: string; asked: string[] } | null>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const captchaRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);
  const { token, reset } = useTurnstile(captchaRef);

  const configured = Boolean(API_URL && TURNSTILE_KEY);
  const blocked = quota?.remaining === 0;

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [messages, busy]);

  const push = (m: Omit<Message, 'id'>) => setMessages((all) => [...all, { ...m, id: nextId.current++ }]);

  async function send(raw: string) {
    const text = raw.trim();
    if (!text || busy || blocked || !configured || !token) return;

    const prior = pending;
    const question = prior ? prior.question : text;
    const context = prior ? `Clarifying questions asked: ${prior.asked.join(' | ')}\nUser's answers: ${text}` : '';

    push({ from: 'user', text });
    setInput('');
    setBusy(true);
    try {
      const res = await fetch(API_URL as string, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, context, turnstileToken: token }),
      });
      const data = (await res.json()) as { answer?: Answer; remaining?: number; limit?: number; error?: string };
      if (!res.ok || !data.answer) {
        push({ from: 'bot', text: data.error ?? 'Something went wrong. Please try again.' });
        if (data.remaining === 0) setQuota({ remaining: 0, limit: data.limit });
        return;
      }
      if (data.remaining !== undefined) setQuota({ remaining: data.remaining, limit: data.limit });
      setPending(
        data.answer.status === 'needs_context' ? { question, asked: data.answer.clarifying_questions } : null,
      );
      push({ from: 'bot', answer: data.answer });
    } catch {
      push({ from: 'bot', text: 'Network error. Please try again.' });
    } finally {
      setBusy(false);
      reset();
    }
  }

  return (
    <div className="chat" aria-label="Inspection readiness assistant demo">
      <div className="chat-head label">
        <span className="chat-dot" /> Inspection readiness assistant <span className="chat-demo">DEMO</span>
      </div>

      <div className="chat-log" ref={logRef} role="log" aria-live="polite">
        {messages.map((m) => (
          <div key={m.id} className={`chat-msg chat-${m.from}`}>
            {m.answer ? <AnswerCard a={m.answer} /> : <div className="chat-bubble">{m.text}</div>}
          </div>
        ))}
        {busy && (
          <div className="chat-msg chat-bot">
            <div className="chat-bubble chat-typing">Drafting, then verifying against sources…</div>
          </div>
        )}
      </div>

      {messages.length === 1 && (
        <div className="chat-suggestions">
          {SUGGESTIONS.map((s) => (
            <button key={s} type="button" onClick={() => void send(s)} disabled={busy || !token || !configured}>
              {s}
            </button>
          ))}
        </div>
      )}

      {configured ? (
        <form
          className="chat-input"
          onSubmit={(e) => {
            e.preventDefault();
            void send(input);
          }}
        >
          <textarea
            value={input}
            maxLength={MAX_QUESTION}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                void send(input);
              }
            }}
            placeholder={
              blocked
                ? 'Demo limit reached'
                : pending
                  ? 'Add the requested details…'
                  : 'e.g. The inspector asks why we do not…'
            }
            disabled={blocked}
            rows={2}
            aria-label="Message"
          />
          <button
            type="submit"
            className={buttonClass('solid', 'sm', 'disabled:cursor-not-allowed disabled:opacity-50')}
            disabled={busy || blocked || !token || !input.trim()}>
            Send
          </button>
        </form>
      ) : (
        <p className="chat-disclaimer">The live demo is not configured in this environment.</p>
      )}

      <div className="chat-meta">
        <div ref={captchaRef} />
        {quota && (
          <span>
            {quota.limit ? `${quota.remaining} of ${quota.limit}` : quota.remaining} demo questions left today
          </span>
        )}
      </div>

      <p className="chat-disclaimer">
        Generic demo built on public FDA and ICH sources. Client versions also use your SOPs and internal guidance.
        AI-generated; verify with QA/Regulatory and counsel before responding to an inspector. Do not enter patient
        data or confidential information.
      </p>
    </div>
  );
}
