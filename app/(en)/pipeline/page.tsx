import { PipelinePage, pageMetadata } from "@/components/site-pages";

export const generateMetadata = () => pageMetadata("pipeline", "en");

export default function Page() {
  return <PipelinePage locale="en" />;
}
