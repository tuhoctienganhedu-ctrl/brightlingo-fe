"use client";

import React, { useEffect, useState } from "react";
import { siteSettingsApi } from "@/lib/api/site-settings";

export interface SupportContactData {
  phone: string;
  email: string;
}

export interface SupportContactResult {
  phone: string;
  email: string;
  phoneHref: string;
}

let cachedLiveContact: SupportContactData | null = null;
let inflightContactPromise: Promise<SupportContactData | null> | null = null;

export function resolvePhoneHref(phone?: string): string {
  const digits = (phone || "").replace(/\D/g, "");
  if (digits.length > 0) {
    return `tel:${digits}`;
  }
  return "";
}

async function fetchLiveSupportContact(): Promise<SupportContactData | null> {
  if (cachedLiveContact) return cachedLiveContact;
  if (!inflightContactPromise) {
    inflightContactPromise = siteSettingsApi
      .getPublicSettings({ cached: false })
      .then((settings) => {
        const phone = (settings.hotline || "").trim();
        const email = (settings.support_email || "").trim();
        const data: SupportContactData = { phone, email };
        // Chỉ cache vĩnh viễn khi nhận được dữ liệu khác mặc định tĩnh, nếu không cho phép lần sau thử lại
        if (phone && phone !== "1900 8989") {
          cachedLiveContact = data;
        }
        return data;
      })
      .catch(() => null)
      .finally(() => {
        inflightContactPromise = null;
      });
  }
  return inflightContactPromise;
}

export function useSupportContact(overrides?: {
  phone?: string;
  email?: string;
}): SupportContactResult {
  const [fetched, setFetched] = useState<SupportContactData | null>(
    () => cachedLiveContact
  );

  const overridePhone = (overrides?.phone || "").trim();
  const overrideEmail = (overrides?.email || "").trim();

  useEffect(() => {
    if (overridePhone && overrideEmail) {
      return;
    }
    let cancelled = false;
    void fetchLiveSupportContact().then((data) => {
      if (!cancelled && data) {
        setFetched(data);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [overridePhone, overrideEmail]);

  const phone = overridePhone || fetched?.phone || "";
  const email = overrideEmail || fetched?.email || "";
  const phoneHref = resolvePhoneHref(phone);

  return { phone, email, phoneHref };
}

export function SupportContactFooter({
  phone,
  email,
  label = "Cần hỗ trợ kỹ thuật hoặc tài liệu?",
  className = "mt-7 pt-5 border-t border-slate-100 text-xs text-slate-500 space-y-1 text-center",
}: {
  phone?: string;
  email?: string;
  label?: string;
  className?: string;
}) {
  const contact = useSupportContact({ phone, email });

  if (!contact.phone && !contact.email) {
    return null;
  }

  return (
    <div className={className}>
      <p className="font-semibold text-slate-600">{label}</p>
      <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
        {contact.phone && (
          <span>
            Hotline:{" "}
            {contact.phoneHref ? (
              <a
                href={contact.phoneHref}
                className="font-bold text-teal-700 hover:underline"
              >
                {contact.phone}
              </a>
            ) : (
              <strong className="text-slate-700">{contact.phone}</strong>
            )}
          </span>
        )}
        {contact.phone && contact.email && (
          <span className="text-slate-300">|</span>
        )}
        {contact.email && (
          <span>
            Email:{" "}
            <a
              href={`mailto:${contact.email}`}
              className="font-bold text-teal-700 hover:underline break-all"
            >
              {contact.email}
            </a>
          </span>
        )}
      </div>
    </div>
  );
}

export function DynamicSupportPhone({
  className = "font-semibold text-primary hover:underline",
}: {
  className?: string;
}) {
  const { phone, phoneHref } = useSupportContact();
  if (!phone) return <span>Hotline hỗ trợ</span>;
  if (phoneHref) {
    return (
      <a href={phoneHref} className={className}>
        {phone}
      </a>
    );
  }
  return <strong className={className}>{phone}</strong>;
}

export function DynamicSupportEmail({
  className = "text-primary font-semibold hover:underline break-all",
}: {
  className?: string;
}) {
  const { email } = useSupportContact();
  if (!email) return <span>email hỗ trợ</span>;
  return (
    <a href={`mailto:${email}`} className={className}>
      {email}
    </a>
  );
}
