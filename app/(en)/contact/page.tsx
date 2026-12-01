import { ContactPage, pageMetadata } from "@/components/site-pages";

export const generateMetadata = () => pageMetadata("contact", "en");

export default function Page() {
  return <ContactPage locale="en" />;
}
