import { PrivacyPage } from "@/components/pages/privacy";
import { privacyPage } from "@/content";
import { pageMetadata } from "../../head-directives";

export const metadata = pageMetadata(privacyPage.lt);

export default function Page() {
  return <PrivacyPage locale="lt" />;
}
