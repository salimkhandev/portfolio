import {
  HiCheckCircle,
  HiClock,
  HiCode,
  HiExternalLink,
  HiLockClosed,
  HiPlay,
} from "react-icons/hi";
import PropTypes from "prop-types";
import { useEffect, useRef, useState } from "react";
import videoPlayerManager from "../utils/videoPlayerManager";

const Project = ({
  title,
  category,
  featured,
  description,
  link,
  githubLink,
  index,
  technologies = [],
  features = [],
  duration,
  challenges,
  cloudinaryVideoUrl,
  cloudinaryThumbnailUrl,
}) => {
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const videoRef = useRef(null);
  const videoContainerRef = useRef(null);
  const videoIdRef = useRef(`project-video-${title}-${index}-${Date.now()}`);

  useEffect(() => {
    if (!cloudinaryVideoUrl || shouldLoadVideo) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShouldLoadVideo(true);
            observer.disconnect();
          }
        });
      },
      { rootMargin: "50px", threshold: 0.1 }
    );

    if (videoContainerRef.current) {
      observer.observe(videoContainerRef.current);
    }

    return () => observer.disconnect();
  }, [cloudinaryVideoUrl, shouldLoadVideo]);

  const handleVideoInteraction = () => {
    if (!isVideoLoaded) {
      setShouldLoadVideo(true);
    }
  };

  useEffect(() => {
    if (!cloudinaryVideoUrl || !shouldLoadVideo) return;

    const videoId = videoIdRef.current;
    let videoElement = null;
    const handlers = { loadedmetadata: null, loadeddata: null };

    const timeoutId = setTimeout(() => {
      videoElement = videoRef.current;
      if (!videoElement) return;

      const handleVideoLoaded = () => {
        videoPlayerManager.registerVideo(videoId, videoElement);
      };

      handlers.loadedmetadata = handleVideoLoaded;
      handlers.loadeddata = handleVideoLoaded;

      if (videoElement.readyState >= 2) {
        videoPlayerManager.registerVideo(videoId, videoElement);
      } else {
        videoElement.addEventListener("loadedmetadata", handleVideoLoaded);
        videoElement.addEventListener("loadeddata", handleVideoLoaded);
      }
    }, 100);

    return () => {
      clearTimeout(timeoutId);
      if (videoElement && handlers.loadedmetadata) {
        videoElement.removeEventListener("loadedmetadata", handlers.loadedmetadata);
        videoElement.removeEventListener("loadeddata", handlers.loadeddata);
      }
      videoPlayerManager.unregisterVideo(videoId);
    };
  }, [cloudinaryVideoUrl, shouldLoadVideo]);

  const hasMedia = Boolean(cloudinaryVideoUrl || cloudinaryThumbnailUrl);

  return (
    <article className="group flex flex-col justify-between h-full rounded-2xl bg-white border border-slate-200/90 hover:border-slate-300 transition-all duration-200 hover:shadow-[0_14px_34px_-14px_rgba(15,23,42,0.12)] overflow-hidden">
      <div>
        {/* Optional Media Preview */}
        {hasMedia && (
          <div className="border-b border-slate-100 bg-slate-50">
            {cloudinaryVideoUrl ? (
              <div
                ref={videoContainerRef}
                className="w-full overflow-hidden relative"
                onMouseEnter={handleVideoInteraction}
                onClick={handleVideoInteraction}
              >
                {!shouldLoadVideo ? (
                  <div className="relative w-full" style={{ aspectRatio: "16/9" }}>
                    {cloudinaryThumbnailUrl ? (
                      <img
                        src={cloudinaryThumbnailUrl}
                        alt={title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-slate-900 flex items-center justify-center">
                        <HiPlay className="w-12 h-12 text-white/60" />
                      </div>
                    )}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/30 transition-colors cursor-pointer">
                      <HiPlay className="w-12 h-12 text-white/90" />
                    </div>
                  </div>
                ) : (
                  <video
                    ref={videoRef}
                    src={cloudinaryVideoUrl}
                    controls
                    className="w-full h-auto object-cover"
                    style={{ aspectRatio: "16/9" }}
                    preload="metadata"
                    onLoadedData={() => setIsVideoLoaded(true)}
                  >
                    Your browser does not support the video tag.
                  </video>
                )}
              </div>
            ) : (
              <img
                src={cloudinaryThumbnailUrl}
                alt={title}
                loading="lazy"
                className="w-full h-auto object-cover"
                style={{ aspectRatio: "16/9" }}
              />
            )}
          </div>
        )}

        {/* Card Body */}
        <div className="p-5 sm:p-6 space-y-4">
          {/* Meta row */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {category && (
                <span className="font-mono text-[11px] font-medium px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200/80">
                  {category}
                </span>
              )}
              {featured && (
                <span className="font-mono text-[11px] font-medium px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200/70">
                  Flagship
                </span>
              )}
            </div>
            {duration && (
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500">
                <HiClock className="w-3.5 h-3.5" />
                {duration}
              </span>
            )}
          </div>

          {/* Title & Description */}
          <div className="space-y-2">
            <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-950 group-hover:text-blue-600 transition-colors">
              {title}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {description}
            </p>
          </div>

          {/* Key Highlights */}
          {features.length > 0 && (
            <ul className="space-y-1.5 pt-1">
              {features.slice(0, 3).map((feature, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed"
                >
                  <HiCheckCircle className="w-3.5 h-3.5 text-slate-400 flex-shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Challenges if any */}
          {challenges && (
            <p className="text-xs text-slate-500 border-l-2 border-slate-200 pl-3 py-0.5">
              {challenges}
            </p>
          )}
        </div>
      </div>

      {/* Card Footer: Tech Stack + Actions */}
      <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-2 space-y-4">
        {technologies.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {technologies.slice(0, 8).map((tech, i) => (
              <span
                key={i}
                className="font-mono px-2 py-0.5 text-[11px] font-medium rounded-md bg-[#FAFAFA] text-slate-700 border border-slate-200/90"
              >
                {tech}
              </span>
            ))}
            {technologies.length > 8 && (
              <span className="font-mono px-2 py-0.5 text-[11px] text-slate-500">
                +{technologies.length - 8}
              </span>
            )}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-slate-100">
          {link && (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium transition-colors"
            >
              <span>Live Demo</span>
              <HiExternalLink className="w-3.5 h-3.5" />
            </a>
          )}

          {githubLink && (
            <a
              href={githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 hover:border-slate-300 text-xs font-medium transition-colors"
            >
              <HiCode className="w-3.5 h-3.5" />
              <span>Source</span>
            </a>
          )}

          {!link && !githubLink && (
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400">
              <HiLockClosed className="w-3.5 h-3.5" />
              <span>Private / Local Tooling</span>
            </span>
          )}
        </div>
      </div>
    </article>
  );
};

Project.propTypes = {
  title: PropTypes.string.isRequired,
  category: PropTypes.string,
  featured: PropTypes.bool,
  description: PropTypes.string.isRequired,
  link: PropTypes.string,
  githubLink: PropTypes.string,
  index: PropTypes.number.isRequired,
  technologies: PropTypes.arrayOf(PropTypes.string),
  features: PropTypes.arrayOf(PropTypes.string),
  duration: PropTypes.string,
  challenges: PropTypes.string,
  cloudinaryVideoUrl: PropTypes.string,
  cloudinaryThumbnailUrl: PropTypes.string,
};

export default Project;
