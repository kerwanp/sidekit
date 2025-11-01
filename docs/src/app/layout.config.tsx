import { LogoSvg } from "@/components/svgs/logo";
import { GithubInfo } from "fumadocs-ui/components/github-info";
import type { BaseLayoutProps, LinkItemType } from "fumadocs-ui/layouts/shared";
import { AlbumIcon, InfoIcon, Package } from "lucide-react";

export const linkItems: LinkItemType[] = [
  {
    text: "Registry",
    url: "/registry",
    icon: <Package />,
    active: "nested-url",
  },
  {
    icon: <AlbumIcon />,
    text: "Blog",
    url: "/blog",
    active: "nested-url",
  },
  {
    icon: <InfoIcon />,
    text: "About",
    url: "/about",
    active: "nested-url",
  },
  {
    type: "custom",
    children: <GithubInfo owner="kerwanp" repo="sidekit" />,
  },
];

export const baseOptions: BaseLayoutProps = {
  nav: {
    title: (
      <>
        <LogoSvg height={32} width="auto" />
      </>
    ),
    url: "/",
  },
  // see https://fumadocs.dev/docs/ui/navigation/links
  links: [],
};
