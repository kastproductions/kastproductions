import { WorkPage } from "@/components/pages/work-page";
import { workPageAt } from "@/content";
import { pageMetadata } from "../../head-directives";

const entry = workPageAt("/uzsakymai-ir-logistika");

export const metadata = pageMetadata(entry.record.lt);

export default function Page() {
  return <WorkPage entry={entry} locale="lt" />;
}
