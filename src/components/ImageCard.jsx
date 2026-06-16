function ImageCard({ src, alt }) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className="
        w-full
        h-full
        object-cover
      "
    />
  );
}

export default ImageCard;