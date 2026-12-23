export type Phase = "standby" | "listening" | "reserved";

export const STATUS_LABEL: Record<Phase, string> = {
  standby: "Standby",
  listening: "Listening",
  reserved: "Reserved",
};
