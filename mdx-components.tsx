import type { MDXComponents } from 'mdx/types';

// Root MDX mapping (required by @next/mdx). Prose is set in OUR typographic voice via the
// E03 `type-*` classes — no default HTML styling reaches the page (§7). `em` uses the serif
// italic (N-2). Children are passed explicitly so jsx-a11y can verify heading/anchor content.
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h2: ({ children, ...props }) => (
      <h2 className="type-display-3" {...props}>
        {children}
      </h2>
    ),
    h3: ({ children, ...props }) => (
      <h3 className="type-display-3" {...props}>
        {children}
      </h3>
    ),
    p: ({ children, ...props }) => (
      <p className="type-body user-content" {...props}>
        {children}
      </p>
    ),
    em: ({ children, ...props }) => (
      <em className="type-emphasis" {...props}>
        {children}
      </em>
    ),
    li: ({ children, ...props }) => (
      <li className="type-body user-content" {...props}>
        {children}
      </li>
    ),
    a: ({ children, ...props }) => (
      <a className="text-accent underline" {...props}>
        {children}
      </a>
    ),
    ...components,
  };
}
