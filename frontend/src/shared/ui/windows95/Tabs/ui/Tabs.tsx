import { TabsList } from "./List";
import { TabsPanel } from "./Panel";
import { TabsRoot } from "./TabsRoot";
import { TabsTab } from "./Tab";

export const Tabs = Object.assign(TabsRoot, {
  List: TabsList,
  Panel: TabsPanel,
  Tab: TabsTab,
});
