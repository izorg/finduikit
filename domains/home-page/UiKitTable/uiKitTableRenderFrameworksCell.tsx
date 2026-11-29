import { HStack, Tooltip } from "@astryxdesign/core";
import * as stylex from "@stylexjs/stylex";

import { Framework, frameworkIcons } from "../../framework";
import type { UiKit } from "../../ui-kit";

const styles = stylex.create({
  frameworkIcon: {
    flexShrink: 0,
  },
  frameworkIconDisabled: {
    opacity: 0.2,
  },
});

export const uiKitTableRenderFrameworksCell = (uiKit: UiKit) => (
  <HStack gap={1} justify="center">
    {Object.values(Framework).map((framework) => {
      const Icon = frameworkIcons[framework];

      const supported = uiKit.frameworks?.includes(framework);

      return (
        <Tooltip content={framework} key={framework}>
          <Icon
            {...stylex.props(
              styles.frameworkIcon,
              !supported && styles.frameworkIconDisabled,
            )}
          />
        </Tooltip>
      );
    })}
  </HStack>
);
