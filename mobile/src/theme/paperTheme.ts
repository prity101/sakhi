import { MD3LightTheme, type MD3Theme } from "react-native-paper";
import { colors } from "./colors";

export const paperTheme: MD3Theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: colors.primary,
    surface: colors.surface,
    background: colors.bg,
    onSurface: colors.text,
    onBackground: colors.text,
    outline: colors.border
  }
};

