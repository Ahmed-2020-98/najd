import { EquipmentPage, pageMetadata } from "@/components/site-pages";

export const generateMetadata = () => pageMetadata("equipment", "en");

export default function Page() {
  return <EquipmentPage locale="en" />;
}
