import type { PortableTextTypeComponentProps } from "@portabletext/react";
import { ConsentGate, usePolicyResolution } from "c15t/tanstack-start";
import ReactPlayer from "react-player";
import type { PortableTextValueOfType } from "../../componentTypes";

export const YouTubeSerializer = ({
  value,
}: PortableTextTypeComponentProps<
  PortableTextValueOfType<"YouTube" | "youtube">
>) => {
  const consentPending = usePolicyResolution().status === "unconfigured";

  if (!value?.url) {
    return null;
  }

  const url = value.url || "";

  return (
    <div className="mt-8 mb-8 aspect-video">
      <ConsentGate
        category="marketing"
        placeholder={
          consentPending ? (
            <span hidden />
          ) : (
            <ConsentGate.Root className="aspect-video">
              <ConsentGate.Title category="marketing">
                Videoen kommer fra YouTube og vises når du godtar
                informasjonskapsler for markedsføring
              </ConsentGate.Title>
              <ConsentGate.Button category="marketing" />
            </ConsentGate.Root>
          )
        }
      >
        <ReactPlayer
          src={url}
          width="100%"
          height="100%"
          className="aspect-video"
          controls={true}
        />
      </ConsentGate>
    </div>
  );
};
