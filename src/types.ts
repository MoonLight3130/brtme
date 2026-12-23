export type Phase = "standby" | "listening" | "reserved";

export const STATUS_LABEL: Record<Phase, string> = {
  standby: "Launching Soon",
  listening: "Signal Open",
  reserved: "Connected",
};

export interface TowerInfo {
  name: string;
  sector: string;
  heightLabel: string;
}
