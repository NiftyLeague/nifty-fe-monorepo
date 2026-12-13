import { legalDocuments } from '@nl/legal/documents'
import '@nl/legal/styles.css'
import LegalContent from '@nl/ui/custom/legal-content'

export default function TermsOfServiceContent() {
  return <LegalContent html={legalDocuments.terms.html} class="px-6 pb-6" />
}
