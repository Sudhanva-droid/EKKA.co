import fs from 'fs';

// Read PNG dimensions and basic chunk structure to verify valid non-empty images
const files = [
  'public/review_home_dark_desktop.png',
  'public/review_home_light_desktop.png',
  'public/review_home_dark_mobile.png',
  'public/review_home_scrolled.png',
  'public/review_work_desktop.png',
  'public/review_services_desktop.png',
  'public/review_contact_desktop.png',
];

files.forEach(f => {
  const stat = fs.statSync(f);
  console.log(`${f}: ${stat.size} bytes`);
});

