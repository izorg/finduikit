import { SegmentedControl, SegmentedControlItem } from "@astryxdesign/core";
import { IconLayoutGrid, IconTable } from "@tabler/icons-react";

import { useUiKitView } from "../../ui-kit";
import { UiKitView } from "../../ui-kit/UiKitView";

export const ViewSegmentedControl = () => {
  const { setUiKitView, uiKitView } = useUiKitView();

  const onUiKitViewChange = (value: string) => {
    const view = Object.values(UiKitView).find((option) => option === value);

    setUiKitView(view ?? UiKitView.Grid);
  };

  return (
    <SegmentedControl
      label="Select view option"
      onChange={onUiKitViewChange}
      value={uiKitView}
    >
      <SegmentedControlItem
        icon={<IconLayoutGrid />}
        label="Grid"
        value={UiKitView.Grid}
      />
      <SegmentedControlItem
        icon={<IconTable />}
        label="Table"
        value={UiKitView.Table}
      />
    </SegmentedControl>
  );
};
