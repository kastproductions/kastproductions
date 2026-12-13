import { ContactPage } from "@/components/pages/contact";
import { contactPage } from "@/content";
import { pageMetadata } from "../../../head-directives";

export const metadata = pageMetadata(contactPage.en);

export default function Page() {
  return <ContactPage locale="en" />;
}
