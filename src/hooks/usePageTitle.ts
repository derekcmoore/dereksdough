import { useEffect } from "react";

const siteName = "Derek's Dough";

export default function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${siteName}` : siteName;
  }, [title]);
}
