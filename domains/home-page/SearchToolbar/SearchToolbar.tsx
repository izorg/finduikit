import { HStack } from "@astryxdesign/core";
import type { StyleXStyles } from "@stylexjs/stylex";

import { Framework, FrameworkSelector, useFramework } from "../../framework";

import { SortingSelector } from "./SortingSelector";
import { ViewSegmentedControl } from "./ViewSegmentedControl";

type SearchToolbarProps = {
  xstyle?: StyleXStyles;
};

export const SearchToolbar = (props: SearchToolbarProps) => {
  const { framework, setFramework } = useFramework();

  const onFrameworkChange = (value: null | string) => {
    const framework = Object.values(Framework).find(
      (option) => option === value,
    );

    setFramework(framework);
  };

  return (
    <HStack gap={2} justify="center" wrap="wrap" {...props}>
      <FrameworkSelector
        hasClear
        isLabelHidden
        label="Framework"
        onChange={onFrameworkChange}
        placeholder="Any framework"
        value={framework ?? null}
        width={160}
      />
      <SortingSelector />
      <ViewSegmentedControl />
    </HStack>
  );
};
