import { forwardRef } from "react";
import { GateArchSurround } from "@/components/artwork/GateOrnament";
import { GatePanel } from "@/components/artwork/GatePanel";
import { WaxSeal } from "@/components/artwork/WaxSeal";

interface RoyalGateProps {
  leftPanelRef: React.RefObject<HTMLDivElement | null>;
  rightPanelRef: React.RefObject<HTMLDivElement | null>;
  sealRef: React.RefObject<HTMLButtonElement | null>;
  onActivateSeal: () => void;
  sealDisabled: boolean;
}

export const RoyalGate = forwardRef<HTMLDivElement, RoyalGateProps>(function RoyalGate(
  { leftPanelRef, rightPanelRef, sealRef, onActivateSeal, sealDisabled },
  ref,
) {
  return (
    <div ref={ref} className="royal-gate">
      <div className="gate-cinematic-glow" aria-hidden="true" />
      <GateArchSurround />
      <div className="royal-gate-doors">
        <GatePanel ref={leftPanelRef} side="left" />
        <GatePanel ref={rightPanelRef} side="right" />
      </div>
      <WaxSeal ref={sealRef} onActivate={onActivateSeal} disabled={sealDisabled} />
    </div>
  );
});
