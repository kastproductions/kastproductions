import { TermsPage } from "@/components/pages/terms";
import { termsPage } from "@/content";
import { pageMetadata } from "../../../head-directives";

export const metadata = pageMetadata(termsPage.en);

export default function Page() {
  return <TermsPage locale="en" />;
}
