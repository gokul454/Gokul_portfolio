import React, { useState } from 'react';
import './ContactForm.css';

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    budget: '$5k - $10k',
    message: ''
  });

  const [status, setStatus] = useState<FormStatus>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      setTimeout(() => {
        setStatus('idle');
        setFormData({ name: '', email: '', budget: '$5k - $10k', message: '' });
      }, 3500);
    }, 1200);
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="name-input" className="form-label">Name</label>
          <input
            id="name-input"
            type="text"
            className="form-input"
            placeholder="Your Name"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label htmlFor="email-input" className="form-label">Email</label>
          <input
            id="email-input"
            type="email"
            className="form-input"
            placeholder="Your@email.com"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="budget-select" className="form-label">Budget</label>
        <select
          id="budget-select"
          className="form-select"
          value={formData.budget}
          onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
        >
          <option value="<$3k">&lt;$3k</option>
          <option value="$3k - $5k">$3k - $5k</option>
          <option value="$5k - $10k">$5k - $10k</option>
          <option value=">$10k">&gt;$10k</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="message-input" className="form-label">Message</label>
        <textarea
          id="message-input"
          className="form-textarea"
          placeholder="Message"
          rows={4}
          required
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
        />
      </div>

      <button
        type="submit"
        className={`form-submit-btn ${status}`}
        disabled={status === 'loading'}
      >
        {status === 'idle' && <span>Submit</span>}
        {status === 'loading' && (
          <div className="btn-spinner" aria-label="Loading spinner" />
        )}
        {status === 'success' && <span>Thank you</span>}
        {status === 'error' && <span>Something went wrong</span>}
      </button>
    </form>
  );
};
