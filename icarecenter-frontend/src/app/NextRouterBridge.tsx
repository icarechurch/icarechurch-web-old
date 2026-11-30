"use client";

import { BrowserRouter } from "react-router-dom";
import { StaticRouter } from "react-router";
import App from "./App";

interface NextRouterBridgeProps {
  url: string;
}

export function NextRouterBridge({ url }: NextRouterBridgeProps) {
  if (typeof window === "undefined") {
    return (
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    );
  }

  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
}
