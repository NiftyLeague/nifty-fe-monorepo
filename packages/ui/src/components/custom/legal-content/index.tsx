interface LegalContentProps {
  /** Trusted, generated repository content. Never pass user-provided HTML. */
  html: string
  class?: string
}

export default function LegalContent(props: LegalContentProps) {
  return <article data-legal-content class={props.class} innerHTML={props.html} />
}
