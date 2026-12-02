import { site, waitlist } from "./content";

/** Mindkét áruházlink megvan-e (különben „Hamarosan” állapot). */
export const storesLive = Boolean(site.appStoreUrl && site.googlePlayUrl);

/** Csak szerveroldalon (build időben) olvasható: be van-e kötve hírlevél-szolgáltató. */
export const newsletterEnabled = Boolean(process.env.NEWSLETTER_WEBHOOK_URL);

/** A várólista-gomb célja: a feliratkozó űrlap, vagy amíg nincs, egy előre kitöltött e-mail. */
export const waitlistHref = newsletterEnabled
  ? "#letoltes"
  : `mailto:${site.email}?subject=${encodeURIComponent(waitlist.mailSubject)}&body=${encodeURIComponent(waitlist.mailBody)}`;
