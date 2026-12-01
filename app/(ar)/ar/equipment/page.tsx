import { EquipmentPage, pageMetadata } from "@/components/site-pages";

export const generateMetadata = () => pageMetadata("equipment", "ar");

export default function Page() {
  return <EquipmentPage locale="ar" />;
}
