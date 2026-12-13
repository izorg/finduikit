import { HStack } from "@astryxdesign/core";
import type { StyleXStyles } from "@stylexjs/stylex";

import { FrameworkSelector } from "./FrameworkSelector";
import { SortingSelector } from "./SortingSelector";
import { ViewSegmentedControl } from "./ViewSegmentedControl";

type SearchToolbarProps = {
  xstyle?: StyleXStyles;
};

export const SearchToolbar = (props: SearchToolbarProps) => (
  <HStack gap={2} justify="center" wrap="wrap" {...props}>
    <FrameworkSelector />
    <SortingSelector />
    <ViewSegmentedControl />
  </HStack>
);
