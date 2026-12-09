import React from 'react';
import { church } from '../../data/homeContent';

const AnnouncementStrip = () => (
  <p className="bg-gold px-4 py-2.5 text-center text-sm font-semibold text-navy">
    Happy Sabbath! Join us this Saturday at {church.sabbathStart} · {church.venue}
  </p>
);

export default AnnouncementStrip;
