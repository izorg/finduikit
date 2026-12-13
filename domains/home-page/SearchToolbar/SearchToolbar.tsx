import {
  HStack,
  SegmentedControl,
  SegmentedControlItem,
} from "@astryxdesign/core";
import type { StyleXStyles } from "@stylexjs/stylex";

import { Framework, FrameworkSelector, useFramework } from "../../framework";
import { useUiKitView } from "../../ui-kit";
import { UiKitView } from "../../ui-kit/UiKitView";

import { SortingSelector } from "./SortingSelector";

type SearchToolbarProps = {
  xstyle?: StyleXStyles;
};

export const SearchToolbar = (props: SearchToolbarProps) => {
  const { framework, setFramework } = useFramework();
  const { setUiKitView, uiKitView } = useUiKitView();

  const onFrameworkChange = (value: null | string) => {
    const framework = Object.values(Framework).find(
      (option) => option === value,
    );

    setFramework(framework);
  };

  const onUiKitViewChange = (value: string) => {
    const view = Object.values(UiKitView).find((option) => option === value);

    setUiKitView(view ?? UiKitView.Grid);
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
      <SegmentedControl
        label="Select view option"
        onChange={onUiKitViewChange}
        value={uiKitView}
      >
        <SegmentedControlItem label="Grid" value="grid" />
        <SegmentedControlItem label="Table" value="table" />
      </SegmentedControl>
    </HStack>
  );
};
