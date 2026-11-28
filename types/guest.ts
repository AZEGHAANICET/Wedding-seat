export type Guest = {
  id: string;
  name: string;
  groupId: number;
  /** Shared ID only when the two guests are explicitly identified as a couple. */
  householdId?: string;
  /** Helps distinguish repeated placeholder invitations without inventing names. */
  note?: string;
};

export type CheckInState = {
  checkedInAt: string;
};

export type PersistedState = {
  version: 1;
  checkIns: Record<string, CheckInState>;
};
