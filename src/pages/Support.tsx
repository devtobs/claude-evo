import { useState, type FormEvent } from 'react';
import { Headphones, Send, Star } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { AsyncCard, CardHeader } from '../components/Card';

const QUICK_REPLIES = ['Reservation help', 'Payment issue', 'Charger problem', 'Something else'];
const FEEDBACK_CHIPS = ["Charger didn't start", 'Price was different', 'Great experience', 'Accessibility issue'];

export default function Support() {
  const [messages, setMessages] = useState<{ from: 'agent' | 'user'; text: string }[]>([
    { from: 'agent', text: 'Hi Tolu, how can we help with your charge?' },
  ]);
  const [live, setLive] = useState(false);
  const [rating, setRating] = useState(0);
  const [draft, setDraft] = useState('');
  const [feedbackStatus, setFeedbackStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const quickReply = (text: string) => {
    setMessages((current) => [...current, { from: 'user', text }, { from: 'agent', text: 'Thanks — a support specialist will help you with that.' }]);
  };

  const toggleLive = () => {
    setLive((value) => !value);
    setMessages((current) => [
      ...current,
      { from: 'agent', text: live ? 'Live chat ended.' : 'You are now in live chat.' },
    ]);
  };

  const sendFeedback = (event: FormEvent) => {
    event.preventDefault();
    if (!draft.trim() || rating === 0) {
      setFeedbackStatus('error');
      return;
    }
    setFeedbackStatus('success');
  };

  const retryFeedback = () => {
    if (draft.trim() && rating > 0) setFeedbackStatus('success');
  };

  return (
    <>
      <PageHeader title="Support" />
      <div className="grid gap-5 xl:grid-cols-2">
        <AsyncCard>
          <CardHeader
            icon={<Headphones size={20} />}
            title="Live chat"
            right={(
              <button className="btn btn-primary btn-sm" onClick={toggleLive}>
                {live ? 'End chat' : 'Live chat'}
              </button>
            )}
          />
          <div className="mt-5 max-h-[320px] space-y-3 overflow-y-auto" aria-live="polite">
            {messages.map((message, index) => (
              <div
                key={`${message.from}-${index}`}
                className={`max-w-[85%] rounded-2xl p-3 text-sm ${message.from === 'user' ? 'ml-auto bg-[var(--brand-soft)] text-[var(--brand-text)]' : 'bg-inner text-t2'}`}
              >
                {message.text}
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {QUICK_REPLIES.map((reply) => <button key={reply} className="chip" onClick={() => quickReply(reply)}>{reply}</button>)}
          </div>
        </AsyncCard>

        <AsyncCard>
          <CardHeader icon={<Star size={20} />} title="Feedback" />
          <form className="mt-5" onSubmit={sendFeedback}>
            <div className="flex items-center gap-1" role="group" aria-label="Star rating">
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  key={value}
                  type="button"
                  className="icon-btn"
                  aria-label={`${value} star${value === 1 ? '' : 's'}`}
                  aria-pressed={rating >= value}
                  onClick={() => setRating(value)}
                >
                  <Star size={20} fill={rating >= value ? 'currentColor' : 'none'} className={rating >= value ? 'text-[var(--brand-text)]' : ''} />
                </button>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {FEEDBACK_CHIPS.map((chip) => <button key={chip} type="button" className="chip" onClick={() => setDraft(chip)}>{chip}</button>)}
            </div>
            <label className="mt-4 block text-sm text-t2" htmlFor="feedback-message">Message</label>
            <textarea
              id="feedback-message"
              value={draft}
              onChange={(event) => { setDraft(event.target.value); setFeedbackStatus('idle'); }}
              className="search-pill mt-2 min-h-28 w-full items-start rounded-2xl py-3 text-[var(--text)]"
              placeholder="Tell us about your experience"
            />
            {feedbackStatus === 'success' && <p className="mt-3 text-sm text-[var(--ok-t)]" role="status">Thanks — we've got it.</p>}
            {feedbackStatus === 'error' && (
              <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-[var(--bad-t)]" role="alert">
                <span>Message didn't send.</span>
                <button type="button" className="btn btn-outline btn-sm" onClick={retryFeedback}>Retry</button>
              </div>
            )}
            <button type="submit" className="btn btn-primary mt-5 w-full"><Send size={18} />Send message</button>
          </form>
        </AsyncCard>
      </div>
    </>
  );
}
