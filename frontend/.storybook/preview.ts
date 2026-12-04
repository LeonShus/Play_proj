import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import { definePreview } from "@storybook/react-vite";
import { storybookLayout } from "./storybookLayout";
import { MINIMAL_VIEWPORTS } from "storybook/viewport";

import { windows95Theme } from "../src/shared/ui/windows95/theme";

const viewports = {
  desktop: {
    name: "Desktop",
    styles: { height: "1024px", width: "1280px" },
    type: "desktop" as const,
  },
  mobileLarge: {
    name: "Mobile L",
    styles: { height: "956px", width: "440px" },
    type: "mobile" as const,
  },
  mobileMedium: {
    name: "Mobile M",
    styles: { height: "667px", width: "375px" },
    type: "mobile" as const,
  },
  mobileSmall: {
    name: "Mobile S",
    styles: MINIMAL_VIEWPORTS.mobile1.styles,
    type: "mobile" as const,
  },
};

const preview = definePreview({
  addons: [addonA11y(), addonDocs()],
  decorators: [storybookLayout],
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
    viewport: {
      options: viewports,
    },
  },
  initialGlobals: {
    viewport: { isRotated: false, value: "desktop" },
  },
});

export default preview;
