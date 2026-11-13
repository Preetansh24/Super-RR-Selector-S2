import React from "react";
import { EvidenceType } from "@/types/data";

interface EvidenceBadgeProps {
  type: EvidenceType;
  children?: React.ReactNode;
  className?: string;
}

export const EvidenceBadge: React.FC<EvidenceBadgeProps> = ({
  type,
  children,
  className = "",
}) => {
  // Badging rule:
  // DATA: Solid dot (●), highly verified ground truth
  // REPORTED: Hollow dot (○), external media reports
  // ESTIMATE: Dashed/dotted (◌), risk judgment / estimation
  const config = {
    DATA: {
      symbol: "●",
      label: "DATA",
      badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-300",
      dotClass: "text-emerald-600 font-bold",
    },
    REPORTED: {
      symbol: "○",
      label: "REPORTED",
      badgeClass: "bg-blue-50 text-blue-700 border-blue-300",
      dotClass: "text-blue-500 font-bold",
    },
    ESTIMATE: {
      symbol: "◌",
      label: "ESTIMATE",
      badgeClass: "bg-amber-50 text-amber-700 border-amber-300 border-dashed",
      dotClass: "text-amber-500 font-bold",
    },
  }[type];

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[11px] font-mono font-medium shadow-xs ${config.badgeClass} ${className}`}
      title={`Evidence Standard: ${config.label}`}
    >
      <span className={config.dotClass} aria-hidden="true">
        {config.symbol}
      </span>
      <span>{children || config.label}</span>
    </span>
  );
};
