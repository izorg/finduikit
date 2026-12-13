import { Selector } from "@astryxdesign/core";
import { IconAbc, IconClock, IconStar } from "@tabler/icons-react";

import { Sorting, useSorting } from "../../sorting";

const sortingOptions = [
  { icon: IconAbc, label: "By name", value: Sorting.ByName },
  { icon: IconStar, label: "By stars", value: Sorting.ByStars },
  { icon: IconClock, label: "By update", value: Sorting.ByUpdate },
];

export const SortingSelector = () => {
  const { setSorting, sorting } = useSorting();

  const onSortingChange = (value: string) => {
    const sorting =
      Object.values(Sorting).find((option) => option === value) ??
      Sorting.ByName;

    setSorting(sorting);
  };

  return (
    <Selector
      isLabelHidden
      label="Sort"
      onChange={onSortingChange}
      options={sortingOptions}
      presentation="adaptive"
      value={sorting}
      width={140}
    />
  );
};
