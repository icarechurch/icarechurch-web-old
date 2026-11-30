import { NextRouterBridge } from "../NextRouterBridge";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug?: string[] }>;
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const path = slug?.length ? `/${slug.join("/")}` : "/";

  return <NextRouterBridge url={path} />;
}
