import { useEffect } from "react";

const SCRIPT_SRC = "/gallery-embed.js";

const SgGallery = () => {
  useEffect(() => {
    const existing = document.querySelector(`script[src="${SCRIPT_SRC}"]`);
    if (existing) {
      existing.remove();
      window.__FS_SON_GALLERY_LOADED = false;
    }
    const s = document.createElement("script");
    s.src = SCRIPT_SRC;
    s.async = true;
    document.body.appendChild(s);
    return () => {
      s.remove();
      window.__FS_SON_GALLERY_LOADED = false;
    };
  }, []);

  return (
    <div id="sg-gallery-root">
      <div className="sg-grid" id="sg-grid" />
      <div className="sg-pagination" id="sg-pagination" />
    </div>
  );
};

export default SgGallery;

declare global {
  interface Window {
    __FS_SON_GALLERY_LOADED?: boolean;
  }
}
