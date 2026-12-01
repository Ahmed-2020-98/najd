import { TankInspectionPage, pageMetadata } from "@/components/site-pages";

export const generateMetadata = () => pageMetadata("tank-inspection", "ar");

export default function Page() {
  return <TankInspectionPage locale="ar" />;
}
