import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import { definePreview } from "@storybook/react-vite";

import { windows95Theme } from "../src/shared/ui/windows95/theme";

const preview = definePreview({
  addons: [addonA11y(), addonDocs()],
  parameters: {
    backgrounds: {
      default: "win95-desktop",
      options: {
        "win95-desktop": {
          name: "Win95 desktop",
          value: windows95Theme.colors.desktop,
        },
        "win95-face": {
          name: "Win95 face",
          value: windows95Theme.colors.buttonFace,
        },
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
});

export default preview;
