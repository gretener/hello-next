// Shows a photo, or a grey labelled box while no photo is set yet.
// Phones load the smaller "-1280" copy, large screens the full image.
// `ratio` crops the photo to that shape (e.g. "4 / 5"); without it the
// photo keeps its own proportions.
export default function Photo({ slug, photo, lang, ratio, sizes = "100vw", eager = false }) {
  const alt = photo?.alt?.[lang] ?? "";
  if (photo?.file) {
    const base = `/fotos/${slug}/${photo.file}`;
    const small = base.replace(/\.jpg$/i, "-1280.jpg");
    const shape = ratio ?? (photo.w && photo.h ? `${photo.w} / ${photo.h}` : "3 / 2");
    return (
      <img
        className="photo"
        style={{ aspectRatio: shape }}
        src={base}
        srcSet={photo.w ? `${small} ${Math.min(photo.w, Math.round((photo.w * 1280) / Math.max(photo.w, photo.h)))}w, ${base} ${photo.w}w` : undefined}
        sizes={sizes}
        width={photo.w}
        height={photo.h}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        decoding="async"
      />
    );
  }
  return (
    <div className="ph" style={{ aspectRatio: ratio ?? "3 / 2" }} role="img" aria-label={alt}>
      [FOTO: {alt}]
    </div>
  );
}
