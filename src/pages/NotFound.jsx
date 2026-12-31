import React from 'react';
import PageLink from '../components/PageLink.jsx';

export default function NotFound() {
  return (
    <section className="bg-[#102D63] text-white py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="text-xs font-bold uppercase tracking-widest text-[#F5B51B]">
          ERROR 404
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold mt-2">Page Not Found</h1>
        <p className="text-white/85 max-w-2xl mt-4 text-base sm:text-lg">
          The page you are looking for does not exist or has moved.
        </p>
        <PageLink
          page="home"
          className="text-center mt-8 inline-flex items-center bg-[#E20D16] hover:bg-[#c50b13] text-white font-bold text-sm uppercase tracking-wider px-7 py-4 rounded-xl shadow-lg transition-all"
        >
          Back to Home
        </PageLink>
      </div>
    </section>
  );
}
