import { HomePage, pageMetadata } from "@/components/site-pages";

export const generateMetadata = () => pageMetadata("home", "en");

export default function Page() {
  return <HomePage locale="en" />;
}
