"use client";

import { useEffect } from "react";

export const UTM_STORAGE_KEY = "nhatsoft_utm_attribution";

export interface StoredUtmAttribution {
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  referrer?: string;
  landingPath?: string;
}

export default function UtmCaptureTracker() {
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const utmSource = params.get("utm_source")?.trim() || undefined;
      const utmMedium = params.get("utm_medium")?.trim() || undefined;
      const utmCampaign = params.get("utm_campaign")?.trim() || undefined;
      const utmContent = params.get("utm_content")?.trim() || undefined;

      if (utmSource || utmMedium || utmCampaign || utmContent) {
        const payload: StoredUtmAttribution = {
          utmSource,
          utmMedium,
          utmCampaign,
          utmContent,
          referrer: document.referrer || undefined,
          landingPath: window.location.pathname,
        };
        sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(payload));
      } else if (!sessionStorage.getItem(UTM_STORAGE_KEY) && document.referrer) {
        const payload: StoredUtmAttribution = {
          referrer: document.referrer,
          landingPath: window.location.pathname,
        };
        sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(payload));
      }
    } catch {
      // Bỏ qua nếu trình duyệt chặn sessionStorage
    }
  }, []);

  return null;
}