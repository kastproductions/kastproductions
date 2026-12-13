import { PrivacyPage } from "@/components/pages/privacy";
import { privacyPage } from "@/content";
import { pageMetadata } from "../../../head-directives";

export const metadata = pageMetadata(privacyPage.en);

export default function Page() {
  return <PrivacyPage locale="en" />;
}
