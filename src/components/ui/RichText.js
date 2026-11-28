import { StoryblokServerRichText } from "@storyblok/react/rsc";
import { hasRichText } from "@/lib/storyblok-utils";

export default function RichText({ doc, className = "", as: Tag = "div" }) {
  if (!hasRichText(doc)) return null;
  return (
    <Tag className={`richtext ${className}`.trim()}>
      <StoryblokServerRichText document={doc} wrapper={false} />
    </Tag>
  );
}
