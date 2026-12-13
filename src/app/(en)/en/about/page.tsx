import { AboutPage } from "@/components/pages/about";
import { aboutPage } from "@/content";
import { pageMetadata } from "../../../head-directives";

export const metadata = pageMetadata(aboutPage.en);

export default function Page() {
  return <AboutPage locale="en" />;
}
