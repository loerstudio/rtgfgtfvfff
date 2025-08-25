"use client";
import dynamic from "next/dynamic";

const RoyceCursor = dynamic(() => import("./RoyceCursor"), { 
  ssr: false,
  loading: () => null 
});

export default function ClientCursor() {
  return <RoyceCursor />;
}