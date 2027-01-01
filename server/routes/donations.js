import { Router } from 'express';
import Donation from '../models/Donation.js';

const router = Router();

// List donations that have not expired, most urgent first
router.get('/', async (req, res) => {
  const donations = await Donation.find({ expiresAt: { $gt: new Date() } }).sort('expiresAt');
  res.json(donations);
});

// Create: pick fields explicitly so clients cannot set status themselves
router.post('/', async (req, res) => {
  const { food, servings, location, contact, expiresAt } = req.body ?? {};
  const donation = await Donation.create({ food, servings, location, contact, expiresAt });
  res.status(201).json(donation);
});

// Claim: check and update in ONE operation, so two people cannot both claim
router.patch('/:id/claim', async (req, res) => {
  const claimedBy = req.body?.claimedBy;
  const name = typeof claimedBy === 'string' ? claimedBy.trim() : '';
  if (!name) return res.status(400).json({ message: 'Your name is required' });

  const donation = await Donation.findOneAndUpdate(
    { _id: req.params.id, status: 'available', expiresAt: { $gt: new Date() } },
    { status: 'claimed', claimedBy: name },
    { returnDocument: 'after' }
  );
  if (!donation) return res.status(409).json({ message: 'This food is no longer available' });
  res.json(donation);
});

router.delete('/:id', async (req, res) => {
  const donation = await Donation.findByIdAndDelete(req.params.id);
  if (!donation) return res.status(404).json({ message: 'Donation not found' });
  res.status(204).end();
});

export default router;
