import {
  Icon,
  Link,
  pixel,
  Table,
  type TableColumn,
  usePowerSearchConfig,
  useTableFiltering,
  useTableStickyColumns,
  VisuallyHidden,
} from "@astryxdesign/core";
import { type StyleXStyles } from "@stylexjs/stylex";
import * as stylex from "@stylexjs/stylex";
import { IconCheck } from "@tabler/icons-react";

import { Framework, useFramework } from "../../framework";
import type { UiKit } from "../../ui-kit";

import { uiKitTableRenderFrameworksCell } from "./uiKitTableRenderFrameworksCell";
import { uiKitTableRenderResourcesCell } from "./uiKitTableRenderResourcesCell";

const styles = stylex.create({
  homepageLink: {
    display: "inline",
  },
  styledIcon: {
    display: "inline-block",
  },
});

const columns: TableColumn<UiKit>[] = [
  {
    header: "Name",
    key: "name",
    renderCell: (uiKit) => (
      <Link href={uiKit.homepage} target="_blank" xstyle={styles.homepageLink}>
        {uiKit.name}
      </Link>
    ),
    width: pixel(280),
  },
  {
    header: "Resources",
    key: "resources",
    renderCell: uiKitTableRenderResourcesCell,
    width: pixel(120),
  },
  {
    align: "center",
    filter: "frameworks",
    header: "Frameworks",
    key: "frameworks",
    renderCell: uiKitTableRenderFrameworksCell,
    width: pixel(140),
  },
  {
    align: "center",
    header: "Styled",
    key: "styled",
    renderCell: (uiKit) =>
      uiKit.unstyled ? (
        <VisuallyHidden>Unstyled</VisuallyHidden>
      ) : (
        <>
          <Icon icon={IconCheck} xstyle={styles.styledIcon} />
          <VisuallyHidden>Styled</VisuallyHidden>
        </>
      ),
    width: pixel(100),
  },
  {
    header: "Styling",
    key: "styling",
    renderCell: (uiKit) => uiKit.styling && [uiKit.styling].flat().join(", "),
    width: pixel(200),
  },
  {
    header: "AI",
    key: "ai",
    renderCell: (uiKit) => uiKit.ai?.map((ai) => ai.type).join(", "),
    width: pixel(200),
  },
  {
    header: "Web Components",
    key: "webComponents",
    renderCell: (uiKit) => uiKit.webComponents,
    width: pixel(160),
  },
];

const fieldDefs = [
  {
    enumValues: Object.values(Framework).map((framework) => ({
      label: framework,
      value: framework,
    })),
    key: "frameworks",
    label: "Framework",
    type: "enum",
  },
] as const;

type UiKitTableProps = {
  uiKits: UiKit[];
  xstyle?: StyleXStyles;
};

export const UiKitTable = ({ uiKits, ...rest }: UiKitTableProps) => {
  const { framework, setFramework } = useFramework();

  const { config } = usePowerSearchConfig(fieldDefs);

  const filter = useTableFiltering<UiKit>({
    filters: {
      frameworks: framework,
    },
    onFilterChange: (columnKey, value) => {
      if (columnKey !== "frameworks") {
        return;
      }

      const framework = Object.values(Framework).find(
        (option) => option === value,
      );

      setFramework(framework);
    },
    searchConfig: config,
  });

  const stickyColumns = useTableStickyColumns<UiKit>({
    startKeys: ["name"],
  });

  return (
    <Table
      columns={columns}
      data={uiKits}
      idKey="name"
      plugins={{ filter, stickyColumns }}
      {...rest}
    />
  );
};
