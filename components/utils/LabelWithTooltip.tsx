import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Info } from "lucide-react";

interface LabelWithTooltipProps {
    htmlFor: string;
    label: string;
    required?: boolean;
    tooltip: string;
}

export function LabelWithTooltip({ htmlFor, label, required, tooltip }: LabelWithTooltipProps) {
    return (
        <div className="flex items-center gap-1">
            <Label htmlFor={htmlFor}>
                {label}
                {required && <span className="text-destructive">*</span>}
            </Label>

            <TooltipProvider>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <Button type="button" variant="ghost" size="icon-sm" aria-label={`Ayuda: ${label}`}>
                            <Info />
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent className="max-w-xs">{tooltip}</TooltipContent>
                </Tooltip>
            </TooltipProvider>
        </div>
    );
}
