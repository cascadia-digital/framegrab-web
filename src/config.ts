// The site's switches. Each one is a single line to change when it's ready.

/** The launch switch. While false, Download and Buy both show "Coming soon". Flip it to go live. */
export const launched = true;

/** Direct download of the notarized app (same downloads-subdomain pattern as Stillread). The signed build isn't up yet. */
const downloadLink = 'https://downloads.framegrab.app/FrameGrab.dmg';

/** Polar checkout for a FrameGrab license (success page: /thanks?checkout_id=…). */
const checkoutLink = 'https://buy.polar.sh/polar_cl_GsCrl6IQf5i4dOiSw9idIyMP6G22yKKV2fGnQ0DqRMD';

export const downloadUrl = launched ? downloadLink : '';
export const checkoutUrl = launched ? checkoutLink : '';

/** Where support email goes. */
export const supportEmail = 'support@framegrab.app';

/** Fathom site ID. Empty keeps analytics off. */
export const fathomSite = 'GMHTNXZD';

/** Polar's customer portal, where buyers find their key and manage their Macs. */
export const customerPortalUrl = 'https://polar.sh/cascadia-digital-inc/portal';

export const minimumMacOS = 'macOS 14 Sonoma or later';
export const trialDays = 7;
export const seats = 2;

/** The regular price in USD, one time. */
export const price = 29;

/**
 * Launch pricing. Polar applies the discount at checkout; this only changes what the site shows.
 * It shows while `launchDiscountActive` is true and `launchEnds` hasn't passed. A build after the end
 * date drops it, and a small script in Layout.astro hides it in the browser if an older build is still live.
 */
export const launchPrice = 19;
export const launchDiscountActive = true;
/** A discount code to show at checkout, if the discount needs one. Empty shows nothing. */
export const launchCode = '';
/** When launch pricing ends: the end of December 31, 2026 in Vancouver. null means no end date is shown. */
export const launchEnds: string | null = '2027-01-01T00:00:00-08:00';
/** The last day, as it reads on the page. */
export const launchEndsLabel = 'December 31';

/** True when this build should show launch pricing at all. */
export const launchOn = launchDiscountActive && (launchEnds === null || Date.now() < Date.parse(launchEnds));

export const usd = (amount: number) => `$${amount}`;
