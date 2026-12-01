import { ServicesPage, pageMetadata } from "@/components/site-pages";

export const generateMetadata = () => pageMetadata("services", "en");

export default function Page() {
  return <ServicesPage locale="en" />;
}
