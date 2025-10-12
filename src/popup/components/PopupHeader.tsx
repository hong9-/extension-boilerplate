import React from "react";

export default function PopupHeader() {
  return (
    <div className="flex items-center gap-2">
      <img src="/assets/icons/speckit-48.svg" alt="speckit" className="w-8 h-8" />
      <h2 className="text-sm font-medium">Speckit Extension</h2>
    </div>
  );
}
