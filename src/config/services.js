// The services shown on the site. Edit this list, then rebuild and redeploy.
//
// While the list is empty, the site shows the general categories below instead.
// Each service needs a unique id. Copy this shape:
//
//   {
//     id: 'my-service',
//     division: 'building',            // 'building' or 'automotive'
//     category: 'Building services',   // one of the categories below
//     title: 'Name of the service',
//     description: 'One or two sentences about it.'
//   }
export const SERVICES = [];

export const SERVICE_CATEGORIES = {
  building: [
    'Building services',
    'Property services',
    'Construction-related services',
    'Property-related solutions'
  ],
  automotive: ['Automotive products', 'Vehicle-related services', 'Automotive solutions']
};
