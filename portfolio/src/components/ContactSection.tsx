import { FormEvent, useState } from 'react';
import { Check, Copy, Send, Terminal } from 'lucide-react';
import { CONTACT_CHANNELS, IDENTITY } from '../data/portfolio';
import './ContactSection.css';

interface TermLine {
  id: number;
  kind: 'in' | 'out' | 'sys';
  text: string;
}

export function ContactSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [cmdInput, setCmdInput] = useState('');
  const [termLines, setTermLines] = useState<TermLine[]>([
    { id: 1, kind: 'sys', text: 'DEDSEC_UPLINK v2.4 // ENCRYPTED CHANNEL READY' },
    { id: 2, kind: 'out', text: 'Type "help" for commands, or use the direct uplink form.' },
  ]);

  const [sender, setSender] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [txStatus, setTxStatus] = useState<'IDLE' | 'SENT'>('IDLE');

  const appendLine = (kind: TermLine['kind'], text: string) => {
    setTermLines((prev) => [...prev.slice(-10), { id: Date.now() + Math.random(), kind, text }]);
  };

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    appendLine('in', `root@guest:~$ ${raw.trim()}`);

    switch (cmd) {
      case 'help':
        appendLine('out', 'COMMANDS: whoami | email | github | linkedin | x | clear');
        break;
      case 'whoami':
        appendLine('out', `${IDENTITY.fullName} (${IDENTITY.handle}) — ${IDENTITY.role}`);
        break;
      case 'email':
        appendLine('out', 'UPLINK: arya@0xarya.dev');
        break;
      case 'github':
        appendLine('out', 'NODE: https://github.com/0xarya');
        break;
      case 'linkedin':
        appendLine('out', 'ID: https://linkedin.com/in/0xarya');
        break;
      case 'x':
        appendLine('out', 'SIGNAL: https://x.com/0xarya_dev');
        break;
      case 'clear':
        setTermLines([{ id: Date.now(), kind: 'sys', text: 'TERMINAL BUFFER CLEARED.' }]);
        break;
      default:
        appendLine('out', `ERR: command "${cmd}" not found. Try "help".`);
    }
  };

  const handleCmdSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(cmdInput);
    setCmdInput('');
  };

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const handleTransmit = (e: FormEvent) => {
    e.preventDefault();
    if (!sender.trim() || !email.trim() || !message.trim()) return;
    setTxStatus('SENT');
    appendLine('sys', `PACKET_DISPATCHED from <${email.trim()}> [${message.trim().length} bytes]`);
    setSender('');
    setEmail('');
    setMessage('');
  };

  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-heading">
      <div className="section-shell">
        <div className="section-header-row">
          <div>
            <span className="section-index-tag">[06] // ENCRYPTED_UPLINK</span>
            <h2
              id="contact-heading"
              className="section-title-condensed glitch-text"
              data-text="OPEN_CHANNEL"
            >
              OPEN_CHANNEL
            </h2>
          </div>
          <span className="contact-ready-pill">PGP // READY_FOR_SIGNAL</span>
        </div>

        <div className="contact-grid">
          {/* Left: Interactive Terminal + Social Nodes */}
          <div className="contact-left-col reveal-block">
            <div className="win95-window contact-terminal">
              <div className="win95-titlebar">
                <span>C:\SYSTEM\UPLINK\TERMINAL.exe</span>
                <span className="win95-controls" aria-hidden="true">
                  <span className="win95-btn">_</span>
                  <span className="win95-btn">X</span>
                </span>
              </div>

              <div className="terminal-output" aria-live="polite">
                {termLines.map((line) => (
                  <div key={line.id} className={`term-line is-${line.kind}`}>
                    {line.text}
                  </div>
                ))}
              </div>

              <form className="terminal-input-row" onSubmit={handleCmdSubmit}>
                <Terminal size={14} aria-hidden="true" className="term-icon" />
                <label htmlFor="uplink-cli-input" className="sr-only">
                  Terminal command
                </label>
                <input
                  id="uplink-cli-input"
                  type="text"
                  value={cmdInput}
                  onChange={(e) => setCmdInput(e.target.value)}
                  placeholder='type "help", "email", "github"...'
                  className="term-input"
                />
                <button type="submit" className="term-exec-btn">
                  EXEC
                </button>
              </form>
            </div>

            <div className="channels-grid">
              {CONTACT_CHANNELS.map((ch) => (
                <div key={ch.id} className="channel-card rgb-hover-card">
                  <div className="channel-top">
                    <span className="channel-label">{ch.label}</span>
                    <button
                      type="button"
                      className="channel-copy-btn"
                      onClick={() => handleCopy(ch.id, ch.value)}
                      aria-label={`Copy ${ch.label}`}
                    >
                      {copiedId === ch.id ? <Check size={13} /> : <Copy size={13} />}
                      <span>{copiedId === ch.id ? 'COPIED' : 'COPY'}</span>
                    </button>
                  </div>
                  <a
                    href={ch.href}
                    target={ch.id === 'email' ? undefined : '_blank'}
                    rel={ch.id === 'email' ? undefined : 'noreferrer'}
                    className="channel-value"
                  >
                    {ch.value}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Direct Transmission Form */}
          <form className="uplink-form win95-window reveal-block" onSubmit={handleTransmit}>
            <div className="win95-titlebar">
              <span>TRANSMIT_PAYLOAD // DIRECT_MSG</span>
              <span className="win95-controls" aria-hidden="true">
                <span className="win95-btn">X</span>
              </span>
            </div>

            <div className="uplink-form-body">
              <div className="form-field">
                <label htmlFor="tx-sender" className="form-label">
                  01 // SENDER_ALIAS
                </label>
                <input
                  id="tx-sender"
                  type="text"
                  required
                  value={sender}
                  onChange={(e) => {
                    setSender(e.target.value);
                    if (txStatus === 'SENT') setTxStatus('IDLE');
                  }}
                  placeholder="handle or name"
                  className="form-input"
                />
              </div>

              <div className="form-field">
                <label htmlFor="tx-email" className="form-label">
                  02 // RETURN_ADDRESS
                </label>
                <input
                  id="tx-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (txStatus === 'SENT') setTxStatus('IDLE');
                  }}
                  placeholder="you@domain.dev"
                  className="form-input"
                />
              </div>

              <div className="form-field">
                <label htmlFor="tx-msg" className="form-label">
                  03 // PAYLOAD_DATA
                </label>
                <textarea
                  id="tx-msg"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (txStatus === 'SENT') setTxStatus('IDLE');
                  }}
                  placeholder="Project collaboration, internship inquiry, or security CTF..."
                  className="form-input form-textarea"
                />
              </div>

              <button type="submit" className="tx-submit-btn rgb-hover-card">
                <Send size={15} aria-hidden="true" />
                <span>{txStatus === 'SENT' ? 'SIGNAL_TRANSMITTED // SEND_ANOTHER' : 'TRANSMIT_SIGNAL()'}</span>
              </button>

              {txStatus === 'SENT' && (
                <p className="tx-confirm" role="status">
                  [OK] Payload queued in terminal log. Direct email also available at arya@0xarya.dev.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
