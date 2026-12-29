import { Icon } from "@astryxdesign/core";
import { useTooltip } from "@astryxdesign/core";
import * as stylex from "@stylexjs/stylex";

import {
  type Framework,
  frameworkIcons,
  frameworkLinks,
} from "../../framework";

const styles = stylex.create({
  icon: {
    display: "inline-block",
  },
});

type UiKitCardFrameworkProps = {
  framework: Framework;
};

export const UiKitCardFramework = ({ framework }: UiKitCardFrameworkProps) => {
  const tooltip = useTooltip();

  return (
    <>
      <a
        aria-describedby={tooltip.describedBy}
        aria-label={framework}
        href={frameworkLinks[framework]}
        ref={tooltip.ref}
        target="_blank"
      >
        <Icon icon={frameworkIcons[framework]} size="sm" xstyle={styles.icon} />
      </a>
      {/* eslint-disable-next-line react-hooks/refs */}
      {tooltip.renderTooltip(framework)}
    </>
  );
};
