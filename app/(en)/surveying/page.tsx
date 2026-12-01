import { SurveyingPage, pageMetadata } from "@/components/site-pages";

export const generateMetadata = () => pageMetadata("surveying", "en");

export default function Page() {
  return <SurveyingPage locale="en" />;
}
