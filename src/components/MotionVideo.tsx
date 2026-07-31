import { useInViewVideo } from '../hooks/useInViewVideo'

type Props = {
  src?: string
  poster: string
  className?: string
  threshold?: number
}

export function MotionVideo({
  src,
  poster,
  className = '',
  threshold = 0.35,
}: Props) {
  const { videoRef, failed, onError } = useInViewVideo({ threshold })
  const showVideo = Boolean(src) && !failed

  return (
    <div className={`motion-video ${className}`.trim()}>
      <img
        className="motion-video__poster"
        src={poster}
        alt=""
        aria-hidden="true"
        draggable={false}
      />
      {showVideo ? (
        <video
          ref={videoRef}
          className="motion-video__el"
          src={src}
          poster={poster}
          muted
          playsInline
          loop
          preload="metadata"
          onError={onError}
        />
      ) : null}
    </div>
  )
}
