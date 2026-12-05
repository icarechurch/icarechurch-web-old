import { useLivestream } from "@/domains/livestreams/hooks/useLivestream";

const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/@ICareCenter-media";
const FACEBOOK_PAGE_URL = "https://www.facebook.com/icarefellowship";

const ChannelLink = () => (
  <a
    className="font-medium text-church-gold underline-offset-4 hover:underline"
    href={YOUTUBE_CHANNEL_URL}
    rel="noopener noreferrer"
    target="_blank"
  >
    Visit our YouTube channel
  </a>
);

export function YouTubeLivestream() {
  const { data, isError, isLoading } = useLivestream();

  if (isLoading) {
    return (
      <div
        aria-live="polite"
        className="flex aspect-video items-center justify-center bg-church-navy px-6 text-center"
        role="status"
      >
        <span className="text-sm text-white/85">
          Checking for a live stream...
        </span>
      </div>
    );
  }

  if (data?.status === "live" || data?.status === "past") {
    const title =
      data.status === "past"
        ? `Watch the latest livestream: ${data.video.title}`
        : `Watch ${data.video.title} live on YouTube`;

    return (
      <div className="aspect-video w-full bg-black">
        <iframe
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="h-full w-full"
          referrerPolicy="strict-origin-when-cross-origin"
          src={`https://www.youtube.com/embed/${encodeURIComponent(data.video.id)}`}
          title={title}
        />
      </div>
    );
  }

  return (
    <div
      aria-live="polite"
      className="flex aspect-video flex-col items-center justify-center gap-3 bg-church-navy px-6 text-center"
      role="status"
    >
      <p className="font-display text-lg text-white md:text-xl">
        {isError
          ? "Live stream status is temporarily unavailable."
          : "We are not live right now."}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
        <ChannelLink />
        <a
          className="font-medium text-white/85 underline-offset-4 hover:text-white hover:underline"
          href={FACEBOOK_PAGE_URL}
          rel="noopener noreferrer"
          target="_blank"
        >
          Visit our Facebook page
        </a>
      </div>
    </div>
  );
}
