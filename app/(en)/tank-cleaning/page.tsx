import { TankCleaningPage, pageMetadata } from "@/components/site-pages";

export const generateMetadata = () => pageMetadata("tank-cleaning", "en");

export default function Page() {
  return <TankCleaningPage locale="en" />;
}
