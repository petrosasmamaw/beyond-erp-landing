/** Small green label in the top-right corner of a sector box: "Active" for Retail & Trading, "Pro" for every other sector. */
const ACTIVE_SECTOR_ID = "retail-trading";

export function SectorPlanBadge({ sectorId }: { sectorId: string }) {
  const active = sectorId === ACTIVE_SECTOR_ID;
  return <span className={`sector-plan-badge${active ? " is-active" : ""}`}>{active ? "Active" : "Pro"}</span>;
}
