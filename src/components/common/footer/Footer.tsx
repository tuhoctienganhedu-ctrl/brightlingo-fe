import Link from "next/link";
import Image from "next/image";
import { ThumbsUp, Users, Video } from "lucide-react";
import { IMAGES } from "@/lib/constants/images";
import { SUPPORT_INFO } from "@/lib/constants/site-config";
import type { PublicSiteSettings } from "@/lib/api/site-settings";

const POLICY_LINKS = [
  { label: "Thanh toán", href: "/chinh-sach-thanh-toan" },
  { label: "Giao tài liệu số", href: "/giao-tai-lieu-so" },
  { label: "Hoàn tiền", href: "/chinh-sach-hoan-tien" },
  { label: "Bảo mật", href: "/chinh-sach-bao-mat" },
  { label: "Điều khoản", href: "/dieu-khoan-su-dung" },
] as const;

interface FooterProps {
  settings?: PublicSiteSettings;
}

export default function Footer({ settings }: FooterProps = {}) {
  const hotline = settings?.hotline || SUPPORT_INFO.hotline;
  const email = settings?.support_email || SUPPORT_INFO.email;
  const workingHours = settings?.working_hours || SUPPORT_INFO.workingHours;
  const fanpageUrl = settings?.fanpage_url || SUPPORT_INFO.fanpageUrl;
  const youtubeTiktokUrl = settings?.youtube_tiktok_url || "";
  const siteName = settings?.site_name || "EngNest";

  // Link cộng đồng học viên chỉ mở sau khi thanh toán, không công khai tại Footer
  const socialLinks = [
    { label: "Fanpage", href: fanpageUrl, icon: ThumbsUp, external: true },
    { label: "Cộng đồng", href: "/#cong-dong", icon: Users, external: false },
    ...(youtubeTiktokUrl
      ? [{ label: "Video", href: youtubeTiktokUrl, icon: Video, external: true }]
      : []),
  ];

  return (
    <footer className="w-full bg-ink text-white/80">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          {/* Thương hiệu + liên hệ */}
          <div className="max-w-sm">
            <Link
              href="/"
              className="inline-flex rounded-lg bg-white px-3 py-2"
            >
              <Image
                src={IMAGES.LOGO}
                alt={`${siteName} Logo`}
                className="h-8 w-auto object-contain"
              />
            </Link>
            <ul className="mt-5 space-y-1.5 text-[15px]">
              <li>
                Hotline:{" "}
                <a
                  href={`tel:${hotline.replace(/\D/g, "")}`}
                  className="font-semibold text-white hover:underline"
                >
                  {hotline}
                </a>
              </li>
              <li>{email}</li>
              <li>{workingHours}</li>
            </ul>
          </div>

          {/* Chính sách */}
          <nav
            aria-label="Chính sách"
            className="flex flex-wrap gap-x-5 gap-y-2 text-[15px]"
          >
            {POLICY_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="underline-offset-4 hover:text-white hover:underline py-2.5 inline-flex items-center min-h-[44px]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Mạng xã hội */}
          <div>
            <p className="text-[15px] font-semibold text-white">
              Kết nối với {siteName}
            </p>
            <div
              className={`mt-3 grid gap-2 ${
                socialLinks.length >= 3 ? "grid-cols-3" : "grid-cols-2"
              }`}
            >
              {socialLinks.map(({ label, href, icon: Icon, external }) =>
                external ? (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
                  >
                    <Icon className="size-3.5" />
                    {label}
                  </a>
                ) : (
                  <Link
                    key={label}
                    href={href}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
                  >
                    <Icon className="size-3.5" />
                    {label}
                  </Link>
                ),
              )}
            </div>
          </div>
        </div>

        {/* Bản quyền */}
        <div className="mt-8 border-t border-white/10 pt-6 text-xs text-white/50">
          <p>© 2026 {siteName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
