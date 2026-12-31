const API = 'http://localhost:5000/api/donations';

// All HTTP calls go through here, so error handling lives in one place
async function request(path = '', method = 'GET', body) {
  const res = await fetch(API + path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
  });
  if (res.status === 204) return null;
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data;
}

export const getDonations = () => request();
export const addDonation = (donation) => request('', 'POST', donation);
export const claimDonation = (id, claimedBy) => request(`/${id}/claim`, 'PATCH', { claimedBy });
export const deleteDonation = (id) => request(`/${id}`, 'DELETE');
