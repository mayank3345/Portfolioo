import { useState } from 'react';
import { askAboutPortfolio } from '../services/portfolioApi.js';
import LoadingScreen from './LoadingScreen.jsx';

export default function AssistantSection() {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    try {
      const { response, data } = await askAboutPortfolio(question);
      setAnswer(response.ok ? data.answer || 'No answer available.' : data.error || 'No answer available.');
    } catch {
      setAnswer('Could not reach the assistant right now.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="section assistant">
      <div className="assistant-copy">
        <p className="eyebrow">03 / PORTFOLIO ASSISTANT</p>
        <span className="assistant-spark" aria-hidden="true">✳</span>
        <h2>Curious about<br />my work?</h2>
        <p className="assistant-description">Ask a question about my projects, skills, or experience. Answers are based on the information in this portfolio.</p>
      </div>
      <div className="assistant-panel">
        <div className="assistant-panel-heading"><span className="assistant-online-dot" /> Portfolio assistant <span className="assistant-prompt">Ask me anything</span></div>
        <form onSubmit={handleSubmit}>
          <label htmlFor="portfolio-question">YOUR QUESTION</label>
          <div className="assistant-input-row">
            <input id="portfolio-question" value={question} onChange={event => setQuestion(event.target.value)} placeholder="What has this person built?" required disabled={busy} />
            <button disabled={busy}>{busy ? 'Asking…' : <>Ask <span aria-hidden="true">↗</span></>}</button>
          </div>
          <p className="assistant-hint">Try asking about a project, technology, or area of experience.</p>
        </form>
        {answer && <div className="answer" aria-live="polite"><p className="eyebrow">ANSWER</p><p>{answer}</p></div>}
      </div>
      <LoadingScreen active={busy} message="Looking through the portfolio…" />
    </section>
  );
}
