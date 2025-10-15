import React, { forwardRef } from "react";
import { cn } from "@/lib/utils";

// Reusable helper to create components with consistent structure
const createComponent = <T extends HTMLElement>(
  tag: keyof JSX.IntrinsicElements,
  defaultClassName: string,
  displayName: string
) => {
  const Component = forwardRef<T, React.HTMLAttributes<T>>((props, ref) => {
    return React.createElement(
      tag,
      { ...props, ref, className: cn(defaultClassName, props.className) },
      props.children
    );
  });
  Component.displayName = displayName;
  return Component;
};

export const H1 = createComponent<HTMLHeadingElement>(
  "h1",
  "scroll-m-20 text-4xl tracking-tight lg:text-5xl",
  "H1"
);

export const H2 = createComponent<HTMLHeadingElement>(
  "h2",
  "scroll-m-20 py-2 text-3xl lg:text-4xl tracking-tight first:mt-0",
  "H2"
);

export const H3 = createComponent<HTMLHeadingElement>("h3", "text-2xl tracking-tight", "H3");

export const H4 = createComponent<HTMLHeadingElement>("h4", "text-xl tracking-tight", "H4");

export const H5 = createComponent<HTMLHeadingElement>("h5", "text-lg", "H5");

export const Lead = createComponent<HTMLParagraphElement>("p", "text-xl text-muted-foreground", "Lead");

export const P = createComponent<HTMLParagraphElement>("p", "leading-7 [&:not(:first-child)]:my-1", "P");

export const Large = createComponent<HTMLDivElement>("div", "text-lg", "Large");

export const Small = createComponent<HTMLParagraphElement>(
  "p",
  "text-xs font-medium leading-none",
  "Small"
);

export const Muted = createComponent<HTMLSpanElement>("span", "text-sm text-muted-foreground", "Muted");

export const InlineCode = createComponent<HTMLSpanElement>(
  "code",
  "relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm",
  "InlineCode"
);

export const MultilineCode = createComponent<HTMLPreElement>(
  "pre",
  "relative rounded bg-muted p-4 font-mono text-sm overflow-x-auto",
  "MultilineCode"
);

export const List = createComponent<HTMLUListElement>("ul", "my-6 ml-6 list-disc [&>li]:mt-2", "List");

export const Span = createComponent<HTMLUListElement>(
  "span",
  "inline-block text-sm leading-none text-primary",
  "Span"
);

export const SpanIcon = createComponent<HTMLUListElement>(
  "span",
  "inline-block me-1 font-[SimSun,sans-serif] leading-none",
  "SpanIcon"
);

export const Quote = createComponent<HTMLQuoteElement>(
  "blockquote",
  "mt-6 border-l-2 pl-6 italic text-muted-foreground",
  "Quote"
);
