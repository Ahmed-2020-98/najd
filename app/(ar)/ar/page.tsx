import { HomePage, pageMetadata } from "@/components/site-pages";

export const generateMetadata = () => pageMetadata("home", "ar");

export default function Page() {
  return <HomePage locale="ar" />;
}
