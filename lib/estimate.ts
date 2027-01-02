/* Sample figures. The sample plan pays a share after a $50 deductible. */
export const WORK: { id: string; label: string; lines: [string, number][]; covers: number }[] = [
  { id: "filling", label: "Filling", lines: [["Tooth-colored filling, back tooth", 220]], covers: 0.8 },
  { id: "crown", label: "Root canal and crown", lines: [["Root canal, back tooth", 1150], ["Crown", 1250]], covers: 0.5 },
];
