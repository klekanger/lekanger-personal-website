import type { PortableTextTypeComponentProps } from "@portabletext/react";
import { ConsentGate } from "c15t/tanstack-start";
import ReactPlayer from "react-player";
import type { PortableTextValueOfType } from "../../componentTypes";

export const YouTubeSerializer = ({
  value,
}: PortableTextTypeComponentProps<PortableTextValueOfType<"YouTube">>) => {
  if (!value?.url) {
    return null;
  }

  const url = value.url || "";

  // YouTube sets cookies, so the player loads only after the visitor accepts
  // marketing cookies. Until then c15t shows a placeholder with a settings link.
  return (
    <div className="mt-8 mb-8 aspect-video">
      <ConsentGate category="marketing">
        <ReactPlayer src={url} width="100%" height="100%" controls={true} />
      </ConsentGate>
    </div>
  );
};
