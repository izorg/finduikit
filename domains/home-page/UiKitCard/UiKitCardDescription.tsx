import {
  Link,
  type LinkifyPattern,
  type LinkProps,
  Text,
  type TextProps,
  useLinkify,
} from "@astryxdesign/core";
import { cloneElement, isValidElement } from "react";

const GITHUB_USER: LinkifyPattern = {
  href: (match) => `https://github.com/${match[1]}`,
  pattern: /@(\w+)/g,
};

type UiKitCardDescriptionProps = {
  children?: string;
} & Omit<TextProps, "children">;

export const UiKitCardDescription = ({
  children = "",
  ...props
}: UiKitCardDescriptionProps) => {
  const nodes = useLinkify(children, { patterns: [GITHUB_USER] });

  if (!children) {
    return null;
  }

  return (
    <Text as="p" {...props}>
      {nodes.map((node) =>
        isValidElement<LinkProps>(node) && node.type === Link
          ? cloneElement(node, {
              hasUnderline: true,
              isExternalLink: false,
              rel: "noreferrer",
              target: "_blank",
            })
          : node,
      )}
    </Text>
  );
};
