import { AboutPage } from "@/components/pages/about";
import { aboutPage } from "@/content";
import { pageMetadata } from "../../head-directives";

export const metadata = pageMetadata(aboutPage.lt);

export default function Page() {
  return <AboutPage locale="lt" />;
}
