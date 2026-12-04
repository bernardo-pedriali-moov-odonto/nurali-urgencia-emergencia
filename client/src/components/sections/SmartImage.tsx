import { useState } from "react";
import { ImageOff } from "lucide-react";

type SmartImageProps = {
  src: string;
  alt: string;
  scene: string;
  className?: string;
  fallbackPaths?: string[];
  fit?: "cover" | "contain";
  objectPosition?: string;
  priority?: boolean;
};

export function SmartImage({
  src,
  alt,
  scene,
  className = "",
  fallbackPaths = [],
  fit = "cover",
  objectPosition,
  priority = false,
}: SmartImageProps) {
  const paths = [src, ...fallbackPaths].filter(
    (path, index, all) => all.indexOf(path) === index,
  );
  const [pathIndex, setPathIndex] = useState(0);
  const [failed, setFailed] = useState(false);

  return failed ? (
    <div
      className={`smart-image-placeholder ${className}`}
      role="img"
      aria-label={`${alt}. Imagem ainda não disponível. ${scene}`}
    >
      <div className="smart-image-placeholder__inner">
        <span className="smart-image-placeholder__icon"><ImageOff size={19} /></span>
        <span className="smart-image-placeholder__eyebrow">Imagem editorial</span>
        <span className="smart-image-placeholder__path">{`/public${src}`}</span>
        <span className="smart-image-placeholder__scene">{scene}</span>
      </div>
    </div>
  ) : (
    <img
      src={paths[pathIndex]}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : undefined}
      className={className}
      style={{ objectFit: fit, ...(objectPosition ? { objectPosition } : {}) }}
      onError={() => {
        if (pathIndex < paths.length - 1) setPathIndex((index) => index + 1);
        else setFailed(true);
      }}
    />
  );
}
