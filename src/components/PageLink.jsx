import React from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../config/routes.js';
import { COMPANY_CONFIG } from '../config/company.js';

// Link to a page by its id in ROUTES. `quote` pre-fills the quotation form,
// e.g. quote={{ division: 'Automotive Solutions', service: 'Service title' }}.
export default function PageLink({ page, quote, children, ...rest }) {
  const params = new URLSearchParams();
  const division = COMPANY_CONFIG.divisions.find((d) => d.name === quote?.division);
  if (division) params.set('division', division.id);
  if (quote?.service) params.set('service', quote.service);
  const query = params.toString();

  return (
    <Link to={ROUTES[page].path + (query ? `?${query}` : '')} {...rest}>
      {children}
    </Link>
  );
}
