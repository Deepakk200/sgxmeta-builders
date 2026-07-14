import { generateMetadataFor } from '@/config/routes';

// Empty route shell (E04). Confirmation content + state guard land in E17. noindex via
// the registry. Metadata is registry-driven.
export function generateMetadata() {
  return generateMetadataFor.applySubmitted();
}

export default function ApplySubmittedPage() {
  return <main id="main" />;
}
