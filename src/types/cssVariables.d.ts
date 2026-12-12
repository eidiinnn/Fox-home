import "react";

// Allows CSS variables in the `style` prop.
declare module "react" {
  interface CSSProperties {
    [variable: `--${string}`]: string | number | undefined;
  }
}
