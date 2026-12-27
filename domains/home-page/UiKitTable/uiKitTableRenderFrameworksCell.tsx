import { HStack, Icon, Link } from "@astryxdesign/core";
import * as stylex from "@stylexjs/stylex";

import { Framework, frameworkIcons, frameworkLinks } from "../../framework";
import type { UiKit } from "../../ui-kit";

const styles = stylex.create({
  disabled: {
    opacity: 0.1,
  },
  icon: {
    flexShrink: 0,
  },
});

export const uiKitTableRenderFrameworksCell = (uiKit: UiKit) =>
  uiKit.frameworks && uiKit.frameworks.length > 0 ? (
    <HStack gap={1} justify="center">
      {Object.values(Framework).map((framework) => (
        <Link
          aria-label={framework}
          href={frameworkLinks[framework]}
          key={framework}
          target="_blank"
          tooltip={framework}
        >
          <Icon
            {...stylex.props(
              styles.icon,
              !uiKit.frameworks?.includes(framework) && styles.disabled,
            )}
            icon={frameworkIcons[framework]}
          />
        </Link>
      ))}
    </HStack>
  ) : null;
