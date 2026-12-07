import { permanentRedirect } from "next/navigation";

export default function LegacyCoursesListRedirectPage() {
  permanentRedirect("/ebook-khoa-hoc");
}
