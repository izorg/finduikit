import "linkify-plugin-mention";

import { Card, Divider, Heading, Link, VStack } from "@astryxdesign/core";
import * as stylex from "@stylexjs/stylex";

import type { UiKit } from "../../ui-kit";

import { UiKitCardDescription } from "./UiKitCardDescription";
import { UiKitCardImage } from "./UiKitCardImage";
import { UiKitCardResources } from "./UiKitCardResources";

const styles = stylex.create({
  container: {
    height: "100%",
  },
  description: {
    flex: "1",
  },
});

type UiKitCardProps = {
  uiKit: UiKit;
};

export const UiKitCard = ({ uiKit }: UiKitCardProps) => {
  return (
    <Card key={uiKit.name}>
      <VStack gap={2} xstyle={styles.container}>
        <Heading level={2} weight="normal">
          <Link
            href={uiKit.homepage}
            rel="noreferrer"
            size="lg"
            target="_blank"
            weight="medium"
          >
            {uiKit.name}
          </Link>
        </Heading>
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
