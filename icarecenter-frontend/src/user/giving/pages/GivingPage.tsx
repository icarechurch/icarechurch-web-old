import { Download, ExternalLink, MapPin, QrCode } from "lucide-react";
import { useEffect } from "react";
import { useGivingSettings } from "@/domains/giving/hooks/useGiving";
import { Link } from "@/shared/navigation";
import { Layout } from "@/shared/components/layout/Layout";
import { Button } from "@/shared/components/ui/button";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { useToast } from "@/shared/hooks/use-toast";
import { GivingHeader } from "@/user/giving/components/GivingHeader";
import { GivingOptionCard } from "@/user/giving/components/GivingOptionCard";
import { GivingQuote } from "@/user/giving/components/GivingQuote";

const Giving = () => {
  const { data: givingSettings, isLoading, error } = useGivingSettings();
  const { toast } = useToast();

  useEffect(() => {
    if (error) {
      toast({
        title: "Error",
        description: "Failed to load giving options",
        variant: "destructive",
      });
    }
  }, [error, toast]);

  const handleDownloadQR = async () => {
    if (!givingSettings?.gcash_qr_url) {
      return;
    }

    try {
      const response = await fetch(givingSettings.gcash_qr_url);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "gcash-qr-code.png";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);

      toast({
        title: "Success",
        description: "QR code downloaded successfully",
      });
    } catch {
      toast({
        title: "Error",
        description: "Failed to download QR code",
        variant: "destructive",
      });
    }
  };

  const platformUrl = givingSettings?.donation_platform_url;
  const hasSafePlatformUrl = Boolean(platformUrl?.startsWith("https://"));

  return (
    <Layout>
      <GivingHeader />

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <div className="grid gap-8 lg:grid-cols-2">
              <div className="space-y-6">
                <Skeleton className="h-56 w-full rounded-lg" />
                <Skeleton className="h-56 w-full rounded-lg" />
              </div>
              <Skeleton className="h-[460px] w-full rounded-lg" />
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 items-stretch gap-6 md:gap-8 lg:grid-cols-12">
                {/* Left Column: Stacked Options */}
                <div className="flex flex-col gap-6 md:gap-8 lg:col-span-5">
                  <GivingOptionCard
                    description="Give in person during service"
                    icon={<MapPin aria-hidden="true" className="h-5 w-5" />}
                    title="Visit Us"
                  >
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Join us for worship and give your offering during our
                      service times. We&apos;d love to see you.
                    </p>
                    <Button
                      asChild
                      className="mt-auto h-11 w-full rounded-md bg-church-navy font-medium text-white shadow-none hover:bg-church-navy/90"
                    >
                      <Link to="/contact#visit-us">
                        <MapPin className="h-4 w-4" />
                        <span>View Location &amp; Times</span>
                      </Link>
                    </Button>
                  </GivingOptionCard>

                  <GivingOptionCard
                    description="Support us online"
                    icon={
                      <ExternalLink aria-hidden="true" className="h-5 w-5" />
                    }
                    title={
                      givingSettings?.donation_platform_name || "Online Giving"
                    }
                  >
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Give securely through our online donation platform. Every
                      contribution makes a difference.
                    </p>
                    {hasSafePlatformUrl && platformUrl ? (
                      <Button
                        asChild
                        className="mt-auto h-11 w-full rounded-md bg-church-orange font-medium text-white shadow-none hover:bg-church-orange-dark"
                      >
                        <a
                          href={platformUrl}
                          rel="noopener noreferrer"
                          target="_blank"
                        >
                          <ExternalLink className="h-4 w-4" />
                          <span>Give Online</span>
                        </a>
                      </Button>
                    ) : (
                      <Button
                        className="mt-auto h-11 w-full rounded-md"
                        disabled
                        variant="outline"
                      >
                        Coming Soon
                      </Button>
                    )}
                  </GivingOptionCard>
                </div>

                {/* Right Column: GCash QR Code */}
                <div className="lg:col-span-7">
                  <GivingOptionCard
                    description="Scan or download QR code"
                    icon={<QrCode aria-hidden="true" className="h-5 w-5" />}
                    title="GCash"
                  >
                    {givingSettings?.gcash_qr_url ? (
                      <>
                        <div className="flex flex-1 items-center justify-center rounded-md border border-border/70 bg-church-cream/60 p-6">
                          <img
                            alt="GCash QR Code"
                            className="max-h-[380px] w-full object-contain"
                            src={givingSettings.gcash_qr_url}
                          />
                        </div>
                        <Button
                          className="mt-auto h-11 w-full rounded-md border-border font-medium hover:bg-church-cream"
                          onClick={handleDownloadQR}
                          variant="outline"
                        >
                          <Download className="h-4 w-4" />
                          <span>Download QR Code</span>
                        </Button>
                      </>
                    ) : (
                      <div className="flex flex-1 items-center justify-center rounded-md border border-border/70 bg-church-cream/50 p-10 text-center">
                        <p className="text-muted-foreground text-sm">
                          GCash QR code will be available soon.
                        </p>
                      </div>
                    )}
                  </GivingOptionCard>
                </div>
              </div>

              <GivingQuote />
            </>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Giving;
