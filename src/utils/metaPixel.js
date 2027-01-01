// src/utils/metaPixel.js
import { META_PIXEL_ID } from '../config/site';

let initialized = false;

const isReady = () => typeof window !== 'undefined' && Boolean(META_PIXEL_ID);

export function ensureMetaPixel() {
  if (!isReady() || initialized) return;
  initialized = true;

  if (!window.fbq) {
    const fbq = function (...args) {
      if (fbq.callMethod) {
        fbq.callMethod(...args);
      } else {
        fbq.queue.push(args);
      }
    };
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = '2.0';
    fbq.queue = [];
    window.fbq = fbq;
    if (!window._fbq) window._fbq = fbq;

    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(script);
  }

  window.fbq('init', META_PIXEL_ID);
}

export function trackPageView() {
  if (!isReady() || typeof window.fbq !== 'function') return;
  window.fbq('track', 'PageView');
}

export function trackLead(details = {}) {
  if (!isReady() || typeof window.fbq !== 'function') return;
  window.fbq('track', 'Lead', details);
  if (details.qualification === 'alta') {
    window.fbq('trackCustom', 'LeadCalificado', details);
  }
}

export function trackContact(channel, details = {}) {
  if (!isReady() || typeof window.fbq !== 'function') return;
  window.fbq('track', 'Contact', { content_name: channel, ...details });
}
