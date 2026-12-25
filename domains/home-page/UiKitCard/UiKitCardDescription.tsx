import "linkify-plugin-mention";

import { Link, Text, type TextProps } from "@astryxdesign/core";
import Linkify from "linkify-react";
import type { IntermediateRepresentation } from "linkifyjs";

const renderLink = ({ attributes, content }: IntermediateRepresentation) => (
  <Link hasUnderline rel="noreferrer" target="_blank" {...attributes}>
    {content}
  </Link>
);

export const UiKitCardDescription = ({ children, ...props }: TextProps) => {
  return (
    <Text as="p" {...props}>
      <Linkify
        options={{
          defaultProtocol: "https",
          formatHref: {
            mention: (href) => `https://github.com${href}`,
          },
          render: renderLink,
        }}
      >
        {children}
      </Linkify>
    </Text>
  );
};
