import { Selector } from "@astryxdesign/core";

import { Framework, frameworkIcons, useFramework } from "../../framework";

const frameworkOptions = Object.values(Framework).map((framework) => ({
  icon: frameworkIcons[framework],
  label: framework,
  value: framework,
}));

export const FrameworkSelector = () => {
  const { framework, setFramework } = useFramework();

  const onFrameworkChange = (value: null | string) => {
    const framework = Object.values(Framework).find(
      (option) => option === value,
    );

    setFramework(framework);
  };

  return (
    <Selector
      hasClear
      isLabelHidden
      label="Framework"
      onChange={onFrameworkChange}
      options={frameworkOptions}
      placeholder="Any framework"
      value={framework ?? null}
      width={160}
    />
  );
};
