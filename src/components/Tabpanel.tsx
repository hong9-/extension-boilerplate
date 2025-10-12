import type React from "react";
import Button from "./ui/Button";

let Header: React.FC | null = null;
try {
  // Try to load a page-specific header component if present
  // @ts-ignore
  Header = require("../tabpanel/components/TabHeader").default;
} catch (e) {
  Header = null;
}

export default function Tabpanel() {
  return (
    <div className="p-4">
      {Header ? <Header /> : <h1 className="text-lg font-semibold">Tab Panel</h1>}
      <p className="mt-2 text-sm text-gray-600">This is a sample tab panel component.</p>
      <div className="mt-4">
        <label className="block text-sm" htmlFor="example-input">
          Example input
        </label>
        <input
          id="example-input"
          className="mt-1 p-2 border rounded w-full"
          placeholder="Type something"
        />
        <div className="mt-2">
          <Button variant="ghost">Submit</Button>
        </div>
      </div>
    </div>
  );
}
