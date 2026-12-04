import { useEffect, useState } from "react";
import { whatsappUrl } from "@/lib/site";
import { siteConfig } from "@/config/siteConfig";

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 350);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={whatsappUrl(siteConfig.whatsappMessages.emergency)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Urgência no WhatsApp"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`floating-whatsapp transition-all duration-300 ${
        visible
          ? "floating-whatsapp--visible opacity-100 translate-y-0 pointer-events-auto"
          : "floating-whatsapp--hidden opacity-0 translate-y-3 pointer-events-none"
      }`}
    >
      <svg
        className="floating-whatsapp__icon"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12.031 2C6.506 2 2.01 6.494 2.01 12.019c0 1.765.461 3.488 1.337 5.006L2 22l5.106-1.339a9.99 9.99 0 0 0 4.925 1.293h.004c5.524 0 10.02-4.494 10.02-10.019A9.95 9.95 0 0 0 19.12 4.91 9.955 9.955 0 0 0 12.031 2Zm5.829 14.139c-.248.698-1.445 1.335-1.999 1.418-.514.077-1.164.109-1.878-.118-.433-.138-.988-.321-1.698-.628-2.989-1.29-4.941-4.316-5.091-4.516-.149-.199-1.217-1.619-1.217-3.089 0-1.47.769-2.192 1.042-2.491.273-.299.596-.374.795-.374.199 0 .398.002.572.01.184.009.43-.07.673.514.248.598.845 2.067.92 2.217.074.149.124.324.025.523-.099.199-.149.324-.298.498-.149.174-.314.389-.448.523-.149.149-.304.311-.131.61.174.299.773 1.275 1.66 2.065 1.141 1.017 2.103 1.332 2.401 1.482.299.149.473.124.647-.075.174-.199.746-.872.945-1.171.199-.299.398-.249.671-.149.274.1 1.74.821 2.039.97.298.15.497.224.571.349.075.125.075.722-.173 1.42Z" />
      </svg>
      <span>Urgência no WhatsApp</span>
    </a>
  );
}
