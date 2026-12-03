/*
  Institute branding for this edition, in one place.
  Used with the institute's permission. The site still says on every page that it is a demo with sample data.

  Logo: put the official logo file in public/college-logo.png (PNG with a transparent background works best).
  Until that file exists, a plain "MVIT" text badge is shown instead.
  blur: true softens the institute name and logo in the sidebar and on the landing page.
*/
export const BRAND = {
  product: 'Smart Classroom',
  institute: 'Sir M. Visvesvaraya Institute of Technology',
  short: 'Sir MVIT',
  city: 'Bengaluru',
  monogram: 'MVIT',
  logo: `${import.meta.env.BASE_URL}college-logo.png`,
  blur: true,
}
