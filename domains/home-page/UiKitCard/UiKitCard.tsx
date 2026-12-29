import "linkify-plugin-mention";

import { Card, Divider, Heading, Link, VStack } from "@astryxdesign/core";
import * as stylex from "@stylexjs/stylex";

import type { UiKit } from "../../ui-kit";

import { UiKitCardDescription } from "./UiKitCardDescription";
import { UiKitCardFrameworks } from "./UiKitCardFrameworks";
import { UiKitCardImage } from "./UiKitCardImage";
import { UiKitCardResources } from "./UiKitCardResources";

const styles = stylex.create({
  container: {
    height: "100%",
  },
  description: {
    flex: "1",
  },
  frameworks: {
    // marginInlineStart: spacingVars["--spacing-2"],
    verticalAlign: "text-bottom",
  },
  headingLink: {
    display: "inline",
  },
});

type UiKitCardProps = {
  uiKit: UiKit;
};

export const UiKitCard = ({ uiKit }: UiKitCardProps) => {
  return (
    <Card key={uiKit.name}>
      <VStack gap={2} xstyle={styles.container}>
        <div>
          <Heading display="inline" level={2} weight="normal">
            <Link
              display="inline"
              href={uiKit.homepage}
              rel="noreferrer"
              size="lg"
              target="_blank"
              weight="medium"
              xstyle={styles.headingLink}
            >
              {uiKit.name}
            </Link>
          </Heading>{" "}
          <UiKitCardFrameworks
            frameworks={uiKit.frameworks}
            xstyle={styles.frameworks}
          />
        </div>
        <UiKitCardImage uiKit={uiKit} />
        <UiKitCardDescription xstyle={styles.description}>
          {uiKit.description}
        </UiKitCardDescription>
        <Divider />
        <UiKitCardResources uiKit={uiKit} />
      </VStack>
    </Card>
  );
};
