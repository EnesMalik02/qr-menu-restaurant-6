import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "./theme-context";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const next = resolvedTheme === "dark" ? "light" : "dark";
  return (
    <Button
      variant="ghost"
      size="icon"
      className="size-11 text-inherit hover:bg-white/15 hover:text-inherit"
      aria-label={next === "dark" ? "Koyu temaya geç" : "Açık temaya geç"}
      onClick={() => setTheme(next)}
    >
      {resolvedTheme === "dark" ? <Sun aria-hidden /> : <Moon aria-hidden />}
    </Button>
  );
}
