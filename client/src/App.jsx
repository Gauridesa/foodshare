import { useEffect, useState } from 'react';
import DonationForm from './DonationForm.jsx';
import * as api from './api.js';

export default function App() {
  const [donations, setDonations] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const load = async () => setDonations(await api.getDonations());
  const normalizedSearch = search.trim().toLowerCase();
  const filteredDonations = donations.filter((donation) =>
    donation.food.toLowerCase().includes(normalizedSearch) ||
    donation.location.toLowerCase().includes(normalizedSearch)
  );

  useEffect(() => {
    load().catch((e) => setError(e.message)).finally(() => setLoading(false));
  }, []);

  // Run an action, refresh the list, show any error. Returns true on success.
  async function run(action) {
    let ok = true;
    setError('');
    try {
      await action();
    } catch (e) {
      setError(e.message);
      ok = false;
    }
    await load().catch((e) => setError(e.message));
    return ok;
  }

  function handleClaim(id) {
    const name = window.prompt('Your name or NGO name');
    if (name) run(() => api.claimDonation(id, name));
  }

  return (
    <main>
      <header>
        <h1>FoodShare</h1>
        <p>Give surplus food to someone nearby before it goes to waste.</p>
      </header>
      {error && <p className="error" role="alert">{error}</p>}
      <div className="layout">
        <DonationForm onAdd={(d) => run(() => api.addDonation(d))} />
        <section>
          <h2>Food near its best-before time</h2>
          <label>
            Search food or pickup location
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Try rice or a location"
            />
          </label>
          {loading && <p>Loading…</p>}
          {!loading && donations.length === 0 && !normalizedSearch && <p>No food listed yet. Post the first donation.</p>}
          {!loading && normalizedSearch && filteredDonations.length === 0 && (
            <p>No donations match your search. Try another food name or pickup location.</p>
          )}
          {filteredDonations.map((d) => (
            <article key={d._id} className={d.status}>
              <h3>{d.food}, {d.servings} servings</h3>
              <p>Pickup: {d.location}. Call {d.contact}.</p>
              <p>Best before {new Date(d.expiresAt).toLocaleString()}</p>
              {d.status === 'claimed' ? (
                <strong>Claimed by {d.claimedBy}</strong>
              ) : (
                <button onClick={() => handleClaim(d._id)}>Claim</button>
              )}
              <button className="remove" onClick={() => run(() => api.deleteDonation(d._id))}>Remove</button>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
