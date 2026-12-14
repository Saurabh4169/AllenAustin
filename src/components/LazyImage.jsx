import { useState } from 'react';

export default function LazyImage({ src, alt, style, className = '' }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onLoad={() => setLoaded(true)}
      className={className}
      style={{
        display: 'block',
        objectFit: 'cover',
        opacity: loaded ? 1 : 0,
        transition: 'opacity 0.3s ease',
        backgroundColor: '#E8E4D8',
        ...style,
      }}
    />
  );
}
