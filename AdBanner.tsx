import { useEffect, useRef } from "react";

interface AdBannerProps {
  slot?: string;
  format?: "auto" | "rectangle" | "horizontal" | "vertical";
  className?: string;
}

export function AdBanner({ slot = "1234567890", format = "auto", className = "" }: AdBannerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current && typeof (window as any).adsbygoogle !== "undefined") {
      try {
        ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
      } catch (e) {}
    }
  }, []);

  return (
    <div ref={ref} className={`ad-container ${className}`}>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}

export function AdSideBar() {
  return (
    <div className="w-full">
      <div className="text-xs text-muted-foreground text-center mb-1">Advertisement</div>
      <AdBanner slot="2345678901" format="vertical" className="min-h-[250px] bg-muted/30 rounded-lg flex items-center justify-center" />
    </div>
  );
}

export function AdHorizontal() {
  return (
    <div className="w-full my-6">
      <div className="text-xs text-muted-foreground text-center mb-1">Advertisement</div>
      <AdBanner slot="3456789012" format="horizontal" className="min-h-[90px] bg-muted/30 rounded-lg flex items-center justify-center" />
    </div>
  );
}
