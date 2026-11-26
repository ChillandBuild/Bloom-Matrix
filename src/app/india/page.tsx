import CountryLandingPage, { countryMetadata } from "@/components/CountryLandingPage";
import { INDIA } from "@/lib/content/countries";

export const metadata = countryMetadata(INDIA);

export default function Page() {
  return <CountryLandingPage page={INDIA} />;
}
