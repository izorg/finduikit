import { HStack, Icon, Link, Tooltip } from "@astryxdesign/core";
import * as stylex from "@stylexjs/stylex";
import {
  IconBrandFigma,
  IconBrandGithub,
  IconBrandStorybook,
  IconWorld,
} from "@tabler/icons-react";
import type { ComponentProps, ComponentType } from "react";

import type { UiKit } from "../../ui-kit";

const styles = stylex.create({
  disabled: {
    opacity: 0.1,
  },
});

const resources = [
  {
    icon: IconWorld,
    key: "homepage",
    label: "Homepage",
  },
  {
    icon: IconBrandGithub,
    key: "repository",
    label: "GitHub",
  },
  {
    icon: IconBrandFigma,
    key: "figma",
    label: "Figma",
  },
  {
    icon: IconBrandStorybook,
    key: "storybook",
    label: "Storybook",
  },
] satisfies {
  icon: ComponentType<ComponentProps<"svg">>;
  key: keyof UiKit;
  label: string;
}[];

export const uiKitTableRenderResourcesCell = (uiKit: UiKit) => (
  <HStack gap={1} justify="center">
    {resources.map(({ icon, key, label }) =>
      uiKit[key] ? (
        <Link
          aria-label={label}
          href={uiKit[key]}
          key={key}
          target="_blank"
          tooltip={label}
        >
          <Icon icon={icon} />
        </Link>
      ) : (
        <Tooltip content={label} key={key}>
          <Icon icon={icon} xstyle={styles.disabled} />
        </Tooltip>
      ),
    )}
  </HStack>
);
