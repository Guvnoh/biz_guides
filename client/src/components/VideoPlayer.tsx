import { useState } from 'react'
import { Icons } from './Icons'

interface VideoPlayerProps {
  videoUrl: string
}

export function VideoPlayer({ videoUrl }: VideoPlayerProps) {
  const [playing, setPlaying] = useState(false)

  if (!videoUrl) {
    return (
      <div className="video-container">
        <div className="play-btn">
          <Icons.PlayArrow />
        </div>
        <div className="video-label">Watch 2min Overview</div>
        <div className="video-sublabel">How to start this business</div>
      </div>
    )
  }

  if (playing) {
    return (
      <iframe
        className="video-frame"
        src={`https://www.youtube.com/embed/${videoUrl}?autoplay=1&playsinline=1`}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        title="Video guide"
      />
    )
  }

  return (
    <div className="video-container" onClick={() => setPlaying(true)}>
      <img
        src={`https://img.youtube.com/vi/${videoUrl}/hqdefault.jpg`}
        alt="Video thumbnail"
        loading="lazy"
      />
      <div className="play-overlay">
        <div className="play-btn">
          <Icons.PlayArrow />
        </div>
        <div className="video-label">Watch 2min Overview</div>
        <div className="video-sublabel">How to start this business</div>
      </div>
    </div>
  )
}
