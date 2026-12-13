import { defineMiddleware } from 'astro:middleware';
import { crossSiteLinks } from 'wicked-web/server/cross-site-links.js';

export const onRequest = defineMiddleware(crossSiteLinks('https://bits.wickedagile.com'));
