import { spacingVars } from "@astryxdesign/core/theme/tokens.stylex";
import * as stylex from "@stylexjs/stylex";

import type { Framework } from "../../framework";

import { UiKitCardFramework } from "./UiKitCardFramework";

const styles = stylex.create({
  container: {
    display: "inline-flex",
    gap: spacingVars["--spacing-1"],
  },
});

type UiKitCardFrameworksProps = {
  frameworks?: Framework[];
  xstyle?: stylex.StyleXStyles;
};

export const UiKitCardFrameworks = ({
  frameworks,
  xstyle,
}: UiKitCardFrameworksProps) => {
  if (!frameworks || frameworks.length === 0) {
    return null;
  }

  return (
    <span {...stylex.props(styles.container, xstyle)}>
      {frameworks.map((framework) => (
        <UiKitCardFramework framework={framework} key={framework} />
      ))}
    </span>
  );
};
