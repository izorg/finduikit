import { HStack, Icon, Link } from "@astryxdesign/core";
import { IconBrandFigma, IconBrandGithub, IconBrandStorybook, IconWorld } from "@tabler/icons-react";

import type { UiKit } from "../../ui-kit";

export const uiKitTableRenderResourcesCell = (uiKit: UiKit) => (
  <HStack gap={1}>
    <Link
      aria-label="Homepage"
      href={uiKit.homepage}
      target="_blank"
      tooltip="Homepage"
    >
      <Icon icon={IconWorld} />
    </Link>
    <Link
      aria-label="GitHub"
      href={uiKit.repository}
      target="_blank"
      tooltip="GitHub"
    >
      <Icon icon={IconBrandGithub} />
    </Link>
    {uiKit.figma && (
      <Link
        aria-label="Figma"
        href={uiKit.figma}
        target="_blank"
        tooltip="Figma"
      >
        <Icon icon={IconBrandFigma} />
      </Link>
    )}
    {uiKit.storybook && (
      <Link
        aria-label="Storybook"
        href={uiKit.storybook}
        target="_blank"
        tooltip="Storybook"
      >
        <Icon icon={IconBrandStorybook} />
      </Link>
    )}
  </HStack>
);
