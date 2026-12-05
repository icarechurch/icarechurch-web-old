"use client";

import App from "./App";

interface NextRouterBridgeProps {
  url: string;
}

export function NextRouterBridge({ url }: NextRouterBridgeProps) {
  void url;
  return <App />;
}
