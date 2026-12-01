import { ContactPage, pageMetadata } from "@/components/site-pages";

export const generateMetadata = () => pageMetadata("contact", "ar");

export default function Page() {
  return <ContactPage locale="ar" />;
}
