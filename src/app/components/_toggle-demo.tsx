"use client";

import { useState } from "react";
import { Toggle } from "@/components/ui/toggle";

function ToggleDemo() {
  const [checked, setChecked] = useState(false);
  const [labeled, setLabeled] = useState(true);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-8">
        <Toggle
          checked={checked}
          onCheckedChange={setChecked}
          label="include_node_modules"
        />
        <Toggle checked={!checked} onCheckedChange={(v) => setChecked(!v)} />
      </div>

      <div className="flex items-center gap-8">
        <Toggle
          checked={labeled}
          onCheckedChange={setLabeled}
          label="enable_strict_mode"
        />
        <Toggle disabled label="disabled_toggle" />
        <Toggle disabled checked label="disabled_checked" />
      </div>
    </div>
  );
}

ToggleDemo.displayName = "ToggleDemo";

export { ToggleDemo };
