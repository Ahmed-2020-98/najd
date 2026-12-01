import { AboutPage, pageMetadata } from "@/components/site-pages";

export const generateMetadata = () => pageMetadata("about", "en");

export default function Page() {
  return <AboutPage locale="en" />;
}
