import { AboutPage, pageMetadata } from "@/components/site-pages";

export const generateMetadata = () => pageMetadata("about", "ar");

export default function Page() {
  return <AboutPage locale="ar" />;
}
