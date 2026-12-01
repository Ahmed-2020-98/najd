import { PipelinePage, pageMetadata } from "@/components/site-pages";

export const generateMetadata = () => pageMetadata("pipeline", "ar");

export default function Page() {
  return <PipelinePage locale="ar" />;
}
