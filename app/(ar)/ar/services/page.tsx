import { ServicesPage, pageMetadata } from "@/components/site-pages";

export const generateMetadata = () => pageMetadata("services", "ar");

export default function Page() {
  return <ServicesPage locale="ar" />;
}
