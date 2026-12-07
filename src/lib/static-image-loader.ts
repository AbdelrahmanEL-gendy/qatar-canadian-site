// Image loader for the static GitHub Pages preview: no optimiser there, so serve the
// file as-is under the repo's base path. The photos are already sized WebP.
export default function staticImageLoader({ src }: { src: string; width: number; quality?: number }) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}`;
}
