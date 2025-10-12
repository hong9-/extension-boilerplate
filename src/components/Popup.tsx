import type React from "react";
import Button from "./ui/Button";

let Header: React.FC | null = null;
try {
  // page-specific header may exist at src/popup/components/PopupHeader.tsx
  // during build this path will be resolved; if not present, fallback is used
  // (this try/catch is only to keep the example robust in different build setups)
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  // @ts-ignore
  Header = require("../popup/components/PopupHeader").default;
} catch (e) {
  Header = null;
}

export default function Popup() {
  return (
    <div className="p-4">
      {Header ? <Header /> : <h1 className="text-lg font-semibold">Popup</h1>}
      <p className="mt-2 text-sm text-gray-600">This is a sample popup component.</p>
      <div className="mt-4">
        <Button>Click me</Button>
      </div>
    </div>
  );
}
