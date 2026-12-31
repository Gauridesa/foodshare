import { useState } from 'react';

const EMPTY = { food: '', servings: '', location: '', contact: '', expiresAt: '' };
const FIELDS = [
  ['food', 'Food', 'text'],
  ['servings', 'Servings', 'number'],
  ['location', 'Pickup location', 'text'],
  ['contact', 'Contact (10 digits)', 'tel'],
  ['expiresAt', 'Best before', 'datetime-local'],
];

export default function DonationForm({ onAdd }) {
  const [form, setForm] = useState(EMPTY);

  async function handleSubmit(event) {
    event.preventDefault();
    const expiresAt = new Date(form.expiresAt).toISOString();
    if (await onAdd({ ...form, expiresAt })) setForm(EMPTY); // keep input if it failed
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Donate food</h2>
      {FIELDS.map(([name, label, type]) => (
        <label key={name}>
          {label}
          <input
            type={type}
            value={form[name]}
            min={type === 'number' ? 1 : undefined}
            onChange={(e) => setForm({ ...form, [name]: e.target.value })}
            required
          />
        </label>
      ))}
      <button>Post donation</button>
    </form>
  );
}
