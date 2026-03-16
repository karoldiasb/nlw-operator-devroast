"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Toggle } from "@/components/ui/toggle";

function ActionsBar() {
  const [roastMode, setRoastMode] = useState(true);

  return (
    <div className="flex w-full items-center justify-between">
      <div className="flex items-center gap-4">
        <Toggle
          checked={roastMode}
          onCheckedChange={setRoastMode}
          label="roast mode"
        />
        <span className="text-caption text-text-tertiary">
          {"// "}maximum sarcasm enabled
        </span>
      </div>

      <Button variant="primary" size="lg">
        $ roast_my_code
      </Button>
    </div>
  );
}

ActionsBar.displayName = "ActionsBar";

export { ActionsBar };
