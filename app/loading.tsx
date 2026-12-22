import { Cog } from "lucide-react";

/**
 * Gear Spin loader — route-transition / loading state.
 * Pure CSS keyframes (transform only), indeterminate: no fake percentage.
 * prefers-reduced-motion renders the settled gear (see app/style.css).
 */
export default function Loading() {
  return (
    <div className="gearLoader" role="status" aria-label="Memuat">
      <Cog className="gearSpin" size={64} strokeWidth={1.6} aria-hidden="true" />
    </div>
  );
}
