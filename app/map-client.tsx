"use client";

import { useEffect } from "react";

export default function MapClient() {
  useEffect(() => {
    void import("../src/js/map");
  }, []);

  return null;
}
