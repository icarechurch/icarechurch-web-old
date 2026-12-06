import { Globe } from "lucide-react";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";

interface AdminGivingPlatformSectionProps {
  platformName: string;
  platformUrl: string;
  onPlatformNameChange: (value: string) => void;
  onPlatformUrlChange: (value: string) => void;
}

export const AdminGivingPlatformSection = ({
  platformName,
  platformUrl,
  onPlatformNameChange,
  onPlatformUrlChange,
}: AdminGivingPlatformSectionProps) => {
  return (
    <div className="space-y-5">
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Globe className="h-4 w-4" />
        </div>
        <div>
          <Label className="font-display font-semibold text-base">
            Online Donation Platform
          </Label>
          <p className="mt-0.5 text-muted-foreground text-xs sm:text-sm">
            Configure a third-party giving link (e.g., Buy Me a Coffee, Ko-fi,
            or PayPal).
          </p>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="platform-name">Platform Name</Label>
        <Input
          id="platform-name"
          onChange={(e) => onPlatformNameChange(e.target.value)}
          placeholder="e.g., Buy Me a Coffee"
          value={platformName}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="platform-url">Platform URL</Label>
        <Input
          id="platform-url"
          onChange={(e) => onPlatformUrlChange(e.target.value)}
          placeholder="https://www.buymeacoffee.com/yourchurch"
          type="url"
          value={platformUrl}
        />
        <p className="text-muted-foreground text-xs">
          Enter the full URL where people can donate online.
        </p>
      </div>
    </div>
  );
};
