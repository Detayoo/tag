import { useTheme } from "next-themes";
import { Toaster as Sonner, ToasterProps } from "sonner";

export const Toaster = (props: ToasterProps) => {
  const { theme = "light" } = useTheme();

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group !text-white border-0"
      style={
        {
          color: "white",
          border: 0,
          /* default (normal) toast colours */
          "--normal-bg": "var(--popover)",
          "--normal-text": "#fff",
          /* per-variant overrides */
          "--success-bg": "#27AE60",
          "--success-text": "#fff",
          "--error-bg": "#cc0000",
          "--error-text": "#fff",
        } as React.CSSProperties
      }
      {...props}
    />
  );
};
