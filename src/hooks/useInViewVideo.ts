import { useEffect, useRef, useState } from 'react'

type Options = {
  threshold?: number
  rootMargin?: string
}

/** Play muted video only while in viewport; pause when off-screen. */
export function useInViewVideo(options: Options = {}) {
  const { threshold = 0.35, rootMargin = '0px' } = options
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video || failed) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return
        if (entry.isIntersecting) {
          void video.play().catch(() => {
            /* autoplay may be blocked; poster stays */
          })
        } else {
          video.pause()
        }
      },
      { threshold, rootMargin },
    )

    observer.observe(video)
    return () => observer.disconnect()
  }, [threshold, rootMargin, failed])

  return {
    videoRef,
    failed,
    onError: () => setFailed(true),
  }
}
