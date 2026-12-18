import { StoryPage } from "@/components/story/story-page";
import { story } from "@/content/story";
import { pageMetadata } from "@/lib/server/seo";

export const metadata = pageMetadata({ title: "Our story", description: story.sub, path: "/story" });

export default function Page() {
  return <StoryPage />;
}
