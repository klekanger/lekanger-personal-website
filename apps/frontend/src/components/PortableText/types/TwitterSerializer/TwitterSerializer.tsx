import type { PortableTextTypeComponentProps } from "@portabletext/react";
import { ConsentGate, usePolicyResolution } from "c15t/tanstack-start";
import { Tweet } from "react-tweet";
import type { PortableTextValueOfType } from "../../componentTypes";

export const TwitterSerializer = ({
  value,
}: PortableTextTypeComponentProps<
  PortableTextValueOfType<"Twitter" | "twitter">
>) => {
  const consentPending = usePolicyResolution().status === "unconfigured";

  if (!value?.tweetId) {
    return null;
  }

  return (
    <ConsentGate
      category="marketing"
      placeholder={
        consentPending ? (
          <span hidden />
        ) : (
          <ConsentGate.Root className="aspect-video">
            <ConsentGate.Title category="marketing">
              Innholdet kommer fra X (Twitter) og vises når du godtar
              informasjonskapsler for markedsføring
            </ConsentGate.Title>
            <ConsentGate.Button category="marketing" />
          </ConsentGate.Root>
        )
      }
    >
      <Tweet id={value.tweetId} />
    </ConsentGate>
  );
};
