import { ImprintPage } from "@/components/pages/imprint";
import { imprintPage } from "@/content";
import { pageMetadata } from "../../../head-directives";

export const metadata = pageMetadata(imprintPage.en);

export default function Page() {
  return <ImprintPage locale="en" />;
}
