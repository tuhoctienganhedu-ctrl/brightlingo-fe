import Image from "next/image";
import Link from "next/link";
import { Check, Lock, Users } from "lucide-react";
import { Container } from "@/components/common/Container";
import { IMAGES } from "@/lib/constants/images";
import { SUPPORT_INFO } from "@/lib/constants/site-config";
import { COMMUNITY_PERKS } from "../data/how-to-buy.data";
import { COMMUNITY_LANDING_CONTENT } from "../data/landing-content.data";
import type {
  BannerItemConfig,
  PublicSiteSettings,
} from "@/lib/api/site-settings";

const COMMUNITY_IMAGES = [
  { src: IMAGES.HERO_BANNER, alt: "Học viên luyện tiếng Anh tại nhà" },
  { src: IMAGES.COURSES.COURSE_2, alt: "Bài đăng hay trong nhóm cộng đồng" },
  { src: IMAGES.COURSES.COURSE_3, alt: "Buổi livestream của giảng viên" },
] as const;

export interface CommunitySectionProps {
  settings?: PublicSiteSettings;
  banner?: BannerItemConfig | null;
  perks?: readonly string[];
}

export function CommunitySection({
  settings,
  banner,
  perks,
}: CommunitySectionProps = {}) {
  const [mainImage, ...sideImages] = COMMUNITY_IMAGES;

  // Link cộng đồng học viên chỉ mở khóa sau khi thanh toán thành công.
  // Trên trang chủ trước khi mua, nút CTA dẫn tới luồng đặt mua nội bộ.
  const rawBannerLink = (banner?.ctaLink || "").trim();
  const isInternalLink =
    rawBannerLink.startsWith("/") || rawBannerLink.startsWith("#");
  const ctaHref = isInternalLink
    ? rawBannerLink
    : "/checkout/toi-tu-hoc-tieng-anh";
  const membersCount =
    settings?.community_members ?? SUPPORT_INFO.communityMembers;
  const rawCtaText = (banner?.ctaText || "").trim();
  const ctaText =
    !rawCtaText || /facebook/i.test(rawCtaText)
      ? "Nhận Ebook & vào cộng đồng"
      : rawCtaText;
  const customMainImage = banner?.desktopImage || "";
  const customMainAlt = banner?.altText || mainImage.alt;
  const resolvedPerks = (perks ?? COMMUNITY_PERKS).filter((item) =>
    item.trim(),
  );

  return (
    <section
      id="cong-dong"
      className="w-full scroll-mt-20 bg-[#FCEFE3] py-12 sm:py-16 lg:py-20"
    >
      <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
        <div>
          <span className="inline-flex rounded-full bg-white px-3 py-1 text-sm font-semibold text-price">
            {banner?.badgeText || COMMUNITY_LANDING_CONTENT.eyebrow}
          </span>
          <h2 className="mt-4 text-[28px] font-bold leading-tight text-ink lg:text-[38px]">
            {banner?.title || COMMUNITY_LANDING_CONTENT.title}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-muted-foreground lg:text-lg">
            {banner?.subtitle || COMMUNITY_LANDING_CONTENT.description}
          </p>
          {resolvedPerks.length > 0 && (
            <ul className="mt-5 space-y-2.5">
              {resolvedPerks.map((perk) => (
                <li
                  key={perk}
                  className="flex items-start gap-2.5 text-base font-medium text-ink"
                >
                  <Check className="mt-1 size-4 shrink-0 text-primary" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
          )}
          <Link
            href={ctaHref}
            className="mt-7 inline-flex h-14 items-center justify-center gap-2 rounded-lg bg-primary px-7 text-lg font-semibold text-white transition-colors hover:bg-primary/90 max-sm:w-full"
          >
            <Users className="size-5" />
            {ctaText}
          </Link>
          <p className="mt-3 flex items-center gap-1.5 text-sm text-muted-foreground">
            <Lock className="size-3.5 shrink-0 text-primary" />
            <span>
              Link tham gia cộng đồng sẽ hiển thị ngay sau khi hoàn tất thanh toán và được gửi kèm trong email.
            </span>
          </p>
          {membersCount && (
            <p className="mt-2 text-[15px] text-muted-foreground">
              <strong className="text-ink">{membersCount}</strong> thành viên
              đang tham gia
            </p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          <div className="relative row-span-2 aspect-[3/4] overflow-hidden rounded-2xl bg-white">
            {customMainImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={customMainImage}
                alt={customMainAlt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            ) : (
              <Image
                src={mainImage.src}
                alt={mainImage.alt}
                fill
                loading="lazy"
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover"
              />
            )}
          </div>
          {sideImages.map((image) => (
            <div
              key={image.alt}
              className="relative overflow-hidden rounded-2xl bg-white"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                loading="lazy"
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
