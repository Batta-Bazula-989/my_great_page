// External profile links used across the page. The structured data ("sameAs" in entry-server.tsx)
// uses UPWORK_PROFILE, the profile without the share parameter; index.html repeats it for the dev server.
export const UPWORK_PROFILE = "https://www.upwork.com/freelancers/~01966ceb979589cb68";
export const UPWORK_PROFILE_URL = `${UPWORK_PROFILE}?mp_source=share`;
export const INSTAGRAM_URL = "https://www.instagram.com/tasca_lab/";
export const TELEGRAM_URL = "https://t.me/Rr9ea";
// Assembled from parts so the address never appears verbatim in the served HTML or bundles.
export const EMAIL = ["romanzakharenko.r", "gmail.com"].join("@");
