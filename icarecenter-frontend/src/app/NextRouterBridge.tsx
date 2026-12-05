"use client";

import { AppRoutes } from "./router/RouteContent";

interface NextRouterBridgeProps {
  url: string;
}

export function NextRouterBridge({ url }: NextRouterBridgeProps) {
  return <AppRoutes initialUrl={url} />;
}
