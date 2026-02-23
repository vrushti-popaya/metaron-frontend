"use client";

import * as React from "react";

import { PGSGCanvas } from "@popaya/pgsg-viewer/react";
// import { RoomPanel } from "./RoomPanel";
import type { PGSGViewer } from "@popaya/pgsg-viewer";

export function ViewerShell() {
  const [viewer, setViewer] = React.useState<PGSGViewer | null>(null);

  const url =
    "https://cdn.marble.worldlabs.ai/239b4930-d76f-4e47-8e0e-e425c7f5ead7/738f38ba-3e43-433f-8ae8-ef699033d49f_ceramic_500k.spz";
  // `http://localhost:9999/v1/scene/963dd2ad-03a5-4aac-aba0-1259200d822e/pgsg`;

  const colliderUrl = "https://cdn.marble.worldlabs.ai/239b4930-d76f-4e47-8e0e-e425c7f5ead7/1c17a744.glb";

  const handleReady = React.useCallback((v: PGSGViewer) => {
    setViewer(v);
  }, []);

  return (
    <div className="relative h-full w-full bg-black">
      <PGSGCanvas src={url} type="ply" onReady={handleReady} colliderSrc={colliderUrl} />

      {/* {viewer && <RoomPanel viewer={viewer} />} */}
    </div>
  );
}