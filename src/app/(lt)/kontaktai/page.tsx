import { ContactPage } from "@/components/pages/contact";
import { contactPage } from "@/content";
import { pageMetadata } from "../../head-directives";

export const metadata = pageMetadata(contactPage.lt);

export default function Page() {
  return <ContactPage locale="lt" />;
}
