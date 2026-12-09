import React, { useState } from 'react';
import Button from '../ui/Button';
import { contacts } from '../../data/homeContent';

const field =
  'mt-2 w-full rounded-2xl border border-muted-onNavy/50 bg-navy-700 px-4 py-3 text-base text-cream';

const PrayerForm = () => {
  const [name, setName] = useState('');
  const [request, setRequest] = useState('');
  const [status, setStatus] = useState(null); // null, 'empty' or 'unavailable'

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!request.trim()) {
      setStatus('empty');
      document.getElementById('prayer-request').focus();
      return;
    }
    // TODO: send { name, request } to a real endpoint (none exists yet).
    // Until then, keep the typed text and say plainly that nothing was sent.
    setStatus('unavailable');
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
      <div>
        <label htmlFor="prayer-name" className="text-sm font-semibold">Name (optional)</label>
        <input
          id="prayer-name"
          type="text"
          autoComplete="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className={field}
        />
      </div>
      <div>
        <label htmlFor="prayer-request" className="text-sm font-semibold">Prayer request</label>
        <textarea
          id="prayer-request"
          rows={4}
          required
          value={request}
          onChange={(event) => {
            setRequest(event.target.value);
            setStatus(null);
          }}
          aria-invalid={status === 'empty'}
          aria-describedby={status ? 'prayer-status' : undefined}
          className={field}
        />
      </div>
      <Button type="submit">Send request</Button>
      <div role="status" id="prayer-status" className="text-base leading-[1.6]">
        {status === 'empty' && <p className="text-gold">Please write your prayer request first.</p>}
        {status === 'unavailable' && (
          <p className="text-gold">
            Your request has not been sent, because online sending is not set up yet. Please call{' '}
            {contacts.pastor.name} on{' '}
            <a href={contacts.pastor.href} className="whitespace-nowrap font-semibold underline">
              {contacts.pastor.phone}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
};

export default PrayerForm;
