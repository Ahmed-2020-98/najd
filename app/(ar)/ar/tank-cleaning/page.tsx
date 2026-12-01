import { TankCleaningPage, pageMetadata } from "@/components/site-pages";

export const generateMetadata = () => pageMetadata("tank-cleaning", "ar");

export default function Page() {
  return <TankCleaningPage locale="ar" />;
}
