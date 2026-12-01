import { TankInspectionPage, pageMetadata } from "@/components/site-pages";

export const generateMetadata = () => pageMetadata("tank-inspection", "en");

export default function Page() {
  return <TankInspectionPage locale="en" />;
}
