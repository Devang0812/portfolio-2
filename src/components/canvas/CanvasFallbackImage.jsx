const CanvasFallbackImage = ({ src, alt }) => (
  <div className="w-full h-full flex items-center justify-center">
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className="max-w-full max-h-full object-contain"
    />
  </div>
);

export default CanvasFallbackImage;
