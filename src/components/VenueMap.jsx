import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaExternalLinkAlt } from 'react-icons/fa';
import { weddingData } from '../data/weddingData';

const VenueMap = () => {
  const [showMap, setShowMap] = useState(false);
  const venue = weddingData.venue;
  const searchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${venue.name}, Thykoodam, Vyttila, Kochi`)}`;

  return (
    <section className="mt-20 px-4 pb-12" aria-labelledby="venue-heading">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-center mb-10">
        <h2 id="venue-heading" className="font-serif text-3xl sm:text-4xl text-maroon mb-4">Following the Ceremony</h2>
        <p className="text-gray-700 font-medium text-lg">{venue.name}</p>
        <p className="text-gray-500 max-w-2xl mx-auto mt-2">{venue.address}</p>
      </motion.div>
      <div className="w-full max-w-5xl mx-auto bg-white p-6 sm:p-10 rounded-2xl shadow-lg border border-gold/20 text-center">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gold/10"><FaMapMarkerAlt className="text-gold text-3xl" aria-hidden="true" /></div>
        <h3 className="font-serif text-2xl sm:text-3xl text-maroon mb-3">St. Raphel Parish Hall</h3>
        <p className="text-gray-600 mb-6">Thykoodam, Vyttila<br />24 January 2027 · 11:30 AM</p>
        <a href={venue.directionsUrl || searchUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-3 px-6 py-3 bg-maroon text-cream rounded-full">Open in Google Maps <FaExternalLinkAlt size={13} aria-hidden="true" /></a>
        <div className="mt-4"><a href={searchUrl} target="_blank" rel="noopener noreferrer" className="inline-block min-h-11 py-2 text-sm text-gray-600 underline underline-offset-4">Search venue in Google Maps</a></div>
        <button type="button" onClick={() => setShowMap(!showMap)} aria-expanded={showMap} aria-controls="venue-interactive-map" className="mt-3 min-h-11 px-5 py-2 text-maroon border border-gold/40 rounded-full">{showMap ? 'Hide interactive map' : 'Load interactive map'}</button>
        {showMap && <div id="venue-interactive-map" className="mt-6"><iframe src={venue.mapUrl} width="100%" height="360" style={{ border: 0 }} allowFullScreen loading="eager" referrerPolicy="strict-origin-when-cross-origin" title={`${venue.name} venue search map`} className="w-full rounded-xl" /><p className="text-sm text-gray-500 mt-3">If the map does not load, use the directions or venue-search button above.</p></div>}
      </div>
    </section>
  );
};

export default VenueMap;
