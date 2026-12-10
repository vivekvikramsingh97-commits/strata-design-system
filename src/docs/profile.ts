// Your public details. Change them here and every page updates.
export const profile = {
  name: 'Vivek Vikram Singh',
  company: 'Cognivac', // shown as 'by Cognivac'. Leave empty to hide it.
  email: 'projects.vivekvikramsingh@gmail.com',
  portfolioUrl: '', // e.g. 'https://yourname.com'. Leave empty to hide the link.
};

export const mailto =
  `mailto:${profile.email}?subject=${encodeURIComponent('Strata full library')}` +
  `&body=${encodeURIComponent('Hi, I would like access to the full Strata library.\n\nWhat I am building:\nTeam size:\n')}`;
