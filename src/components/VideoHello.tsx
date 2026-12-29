/** Renders the "hello" video if one is set in resume.videoUrl; otherwise nothing. */
export function VideoHello({ src, title, className = "" }: { src: string; title: string; className?: string }) {
  if (!src) return null;
  const isFile = /\.(mp4|webm|mov)$/i.test(src);
  return (
    <div className={`aspect-video overflow-hidden bg-black ${className}`}>
      {isFile ? (
        <video src={src} controls preload="metadata" playsInline className="size-full object-cover" title={title} />
      ) : (
        <iframe
          src={src}
          title={title}
          loading="lazy"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          className="size-full"
        />
      )}
    </div>
  );
}
