import { SurveyingPage, pageMetadata } from "@/components/site-pages";

export const generateMetadata = () => pageMetadata("surveying", "ar");

export default function Page() {
  return <SurveyingPage locale="ar" />;
}
