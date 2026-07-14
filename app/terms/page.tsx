import { generateMetadataFor } from '@/config/routes';

// Empty route shell (E04). Reference layout + legal MDX land in E10. Metadata is registry-driven.
export function generateMetadata() {
  return generateMetadataFor.terms();
}

export default function TermsPage() {
  return <main id="main" />;
}
