import { WorkPage } from "@/components/pages/work-page";
import { workPageAt } from "@/content";
import { pageMetadata } from "../../../head-directives";

const entry = workPageAt("/en/finance-and-accounting");

export const metadata = pageMetadata(entry.record.en);

export default function Page() {
  return <WorkPage entry={entry} locale="en" />;
}
