export type ImpactRecord = {
  co2_saved: number;
  impact_verified: boolean;
};

export function summarizeVerifiedImpact(projects: ImpactRecord[], scans: ImpactRecord[]) {
  const verifiedProjects = projects.filter((record) => record.impact_verified);
  const verifiedScans = scans.filter((record) => record.impact_verified);
  const co2Saved = [...verifiedProjects, ...verifiedScans].reduce(
    (total, record) => total + Number(record.co2_saved ?? 0),
    0,
  );

  return {
    verifiedProjectCount: verifiedProjects.length,
    verifiedScanCount: verifiedScans.length,
    itemsReused: verifiedProjects.length,
    co2Saved,
    ecoScore: verifiedProjects.length * 25 + verifiedScans.length * 5,
    wasteKg: null,
  };
}