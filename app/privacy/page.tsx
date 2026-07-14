import { generateMetadataFor } from '@/config/routes';

// Empty route shell (E04). Reference layout + legal MDX land in E10. Metadata is registry-driven.
export function generateMetadata() {
  return generateMetadataFor.privacy();
}

export default function PrivacyPage() {
  return <main id="main" />;
}
