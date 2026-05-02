import { useEffect } from "react";
import { FORM_EMBED_PAGE_URL, FORM_EMBED_SCRIPT_SRC, FORM_WIDGET_BASE_ID } from "@/lib/site-config";

const EMBED_SCRIPT_ID = "systemic-form-embed-script";

interface Props {
  /** Use "-popup" for modal instance so layout scripts can distinguish iframes. */
  instanceSuffix?: string;
}

/**
 * Direct embed only — matches vendor markup; do not wrap with fixed heights or scroll traps.
 */
const WebsiteFormEmbed = ({ instanceSuffix = "" }: Props) => {
  useEffect(() => {
    if (document.getElementById(EMBED_SCRIPT_ID)) return;
    const s = document.createElement("script");
    s.id = EMBED_SCRIPT_ID;
    s.src = FORM_EMBED_SCRIPT_SRC;
    s.async = true;
    document.body.appendChild(s);
  }, []);

  const iframeId = `${FORM_WIDGET_BASE_ID}${instanceSuffix}`;

  return (
    <iframe
      src={FORM_EMBED_PAGE_URL}
      style={{ width: "100%", height: "100%", border: "none", borderRadius: "10px" }}
      id={iframeId}
      data-layout="{'id':'INLINE'}"
      data-trigger-type="alwaysShow"
      data-trigger-value=""
      data-activation-type="alwaysActivated"
      data-activation-value=""
      data-deactivation-type="neverDeactivate"
      data-deactivation-value=""
      data-form-name="Website Form"
      data-height="588"
      data-layout-iframe-id={iframeId}
      data-form-id="QVVx1CPKpXsy1o6DkdFq"
      title="Website Form"
    />
  );
};

export default WebsiteFormEmbed;
