import { WorkPage } from "@/components/pages/work-page";
import { workPageAt } from "@/content";
import { pageMetadata } from "../../../head-directives";

const entry = workPageAt("/en/compliance-and-checks");

export const metadata = pageMetadata(entry.record.en);

export default function Page() {
  return <WorkPage entry={entry} locale="en" />;
}
