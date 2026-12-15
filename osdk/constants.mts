export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3255" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-325-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.physiotherapysupportpractice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3255" as const;
export const ONTOLOGY_DISPLAY_NAME = "Physiotherapy Support Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an independent physiotherapy technician practice where a mobility-assist robot supports exercise-equipment setup under governor-gated actor supervision, with session, consent, an" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/physiotherapy-support-practice-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PhysiotherapySession": "sessionId",
  "ConsentRecord": "consentId",
  "ExerciseEquipment": "equipmentId",
  "GovernorGate": "gateId",
  "ActorProposal": "proposalId",
  "AuditLedgerEntry": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "approve-governor-gate": {
    "objectType": "GovernorGate",
    "primaryKey": "gateId"
  },
  "block-actor-proposal": {
    "objectType": "ActorProposal",
    "primaryKey": "proposalId"
  },
  "calibrate-equipment": {
    "objectType": "ExerciseEquipment",
    "primaryKey": "equipmentId"
  },
  "record-session-outcome": {
    "objectType": "PhysiotherapySession",
    "primaryKey": "sessionId"
  },
  "revoke-consent": {
    "objectType": "ConsentRecord",
    "primaryKey": "consentId"
  },
  "seal-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
