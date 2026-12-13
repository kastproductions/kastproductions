import { HomePage } from "@/components/pages/home";
import { homePage } from "@/content";
import { pageMetadata } from "../../head-directives";

export const metadata = pageMetadata(homePage.en);

export default function Page() {
  return <HomePage locale="en" />;
}
