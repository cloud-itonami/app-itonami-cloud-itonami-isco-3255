import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3255 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPhysiotherapySession = defineObject({
  apiName: "PhysiotherapySession",
  displayName: "Physiotherapy Session",
  pluralDisplayName: "Physiotherapy Sessions",
  description: "A single supervised physiotherapy session record containing exercise plan, duration, and outcome metrics.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    sessionDate: ts(),
    durationMinutes: int(),
    exercisePlanId: str(),
    outcomeScore: dbl(),
    sessionStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConsentRecord = defineObject({
  apiName: "ConsentRecord",
  displayName: "Consent Record",
  pluralDisplayName: "Consent Records",
  description: "Patient consent artifact governing data collection, robot-assisted treatment, and session participation.",
  primaryKeyPropertyApiName: "consentId",
  titlePropertyApiName: "consentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    consentId: str(),
    consentType: str(),
    grantedAt: ts(),
    revokedAt: ts(),
    isRobotAssistPermitted: bool(),
    consentVersion: str(),
    sessionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExerciseEquipment = defineObject({
  apiName: "ExerciseEquipment",
  displayName: "Exercise Equipment",
  pluralDisplayName: "Exercise Equipments",
  description: "Physical exercise equipment managed by the mobility-assist robot for setup and supervised use.",
  primaryKeyPropertyApiName: "equipmentId",
  titlePropertyApiName: "equipmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    equipmentId: str(),
    equipmentName: str(),
    robotSetupStatus: str(),
    lastCalibration: ts(),
    calibrationScore: dbl(),
    isSafetyCertified: bool(),
    sessionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorGate = defineObject({
  apiName: "GovernorGate",
  displayName: "Governor Gate",
  pluralDisplayName: "Governor Gates",
  description: "Governor-gated action authorization record; the Physiotherapy Support Governor evaluates and approves or blocks proposed actions.",
  primaryKeyPropertyApiName: "gateId",
  titlePropertyApiName: "gateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    gateId: str(),
    actionProposalId: str(),
    riskLevel: str(),
    governorDecision: str(),
    decisionTimestamp: ts(),
    requiresHumanSignoff: bool(),
    proposalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorProposal = defineObject({
  apiName: "ActorProposal",
  displayName: "Actor Proposal",
  pluralDisplayName: "Actor Proposals",
  description: "An action proposed by the governor-gated actor for execution, pending governor evaluation.",
  primaryKeyPropertyApiName: "proposalId",
  titlePropertyApiName: "proposalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    proposalId: str(),
    proposedActionType: str(),
    proposedBy: str(),
    proposedAt: ts(),
    targetEquipmentId: str(),
    isHighRisk: bool(),
    equipmentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "Immutable audit record capturing governance decisions, robot actions, and session events for compliance and traceability.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    eventType: str(),
    eventTimestamp: ts(),
    actorId: str(),
    relatedEntityId: str(),
    isImmutable: bool(),
    gateId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSessionHasConsent = defineLink({
  apiName: "sessionHasConsent",
  one: {
    object: objPhysiotherapySession,
    metadata: {
      apiName: "consentRecords",
      displayName: "consentRecords",
      pluralDisplayName: "consentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConsentRecord,
    metadata: {
      apiName: "sessions",
      displayName: "sessions",
      pluralDisplayName: "sessions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkSessionUsesEquipment = defineLink({
  apiName: "sessionUsesEquipment",
  one: {
    object: objPhysiotherapySession,
    metadata: {
      apiName: "equipmentRecords",
      displayName: "equipmentRecords",
      pluralDisplayName: "equipmentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExerciseEquipment,
    metadata: {
      apiName: "sessions",
      displayName: "sessions",
      pluralDisplayName: "sessions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkActorProposalEvaluatedBy = defineLink({
  apiName: "actorProposalEvaluatedBy",
  one: {
    object: objActorProposal,
    metadata: {
      apiName: "governorGates",
      displayName: "governorGates",
      pluralDisplayName: "governorGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorGate,
    metadata: {
      apiName: "actorProposals",
      displayName: "actorProposals",
      pluralDisplayName: "actorProposals",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proposalId",
});

export const linkGovernorGateAuditedIn = defineLink({
  apiName: "governorGateAuditedIn",
  one: {
    object: objGovernorGate,
    metadata: {
      apiName: "auditLedgerEntries",
      displayName: "auditLedgerEntries",
      pluralDisplayName: "auditLedgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "governorGates",
      displayName: "governorGates",
      pluralDisplayName: "governorGates",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "gateId",
});

export const linkEquipmentSetupProposedBy = defineLink({
  apiName: "equipmentSetupProposedBy",
  one: {
    object: objExerciseEquipment,
    metadata: {
      apiName: "actorProposals",
      displayName: "actorProposals",
      pluralDisplayName: "actorProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorProposal,
    metadata: {
      apiName: "equipmentRecords",
      displayName: "equipmentRecords",
      pluralDisplayName: "equipmentRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "equipmentId",
});

export const actionApproveGovernorGate = defineCreateObjectAction({
  objectType: objGovernorGate,
  apiName: "approve-governor-gate",
  displayName: "Approve Governor Gate",
  description: "Approve a governor gate evaluation, allowing the proposed actor action to proceed. Safety-critical actions require human sign-off before approval.",
  status: "active",
  parameterConfiguration: {
    gateId: reqStr(),
    actionProposalId: reqStr(),
    riskLevel: reqStr(),
    governorDecision: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionBlockActorProposal = defineCreateObjectAction({
  objectType: objActorProposal,
  apiName: "block-actor-proposal",
  displayName: "Block Actor Proposal",
  description: "Block an actor-proposed action from execution, typically triggered by a governor gate evaluation returning a blocked decision.",
  status: "active",
  parameterConfiguration: {
    proposalId: reqStr(),
    proposedActionType: reqStr(),
    proposedBy: reqStr(),
    proposedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCalibrateEquipment = defineCreateObjectAction({
  objectType: objExerciseEquipment,
  apiName: "calibrate-equipment",
  displayName: "Calibrate Equipment",
  description: "Initiate a robot-assisted calibration cycle for exercise equipment, updating calibration score and timestamp.",
  status: "active",
  parameterConfiguration: {
    equipmentId: reqStr(),
    equipmentName: reqStr(),
    robotSetupStatus: reqStr(),
    lastCalibration: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordSessionOutcome = defineCreateObjectAction({
  objectType: objPhysiotherapySession,
  apiName: "record-session-outcome",
  displayName: "Record Session Outcome",
  description: "Record the final outcome score and set session status to completed after a physiotherapy session concludes.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    sessionDate: reqTs(),
    durationMinutes: reqInt(),
    exercisePlanId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeConsent = defineCreateObjectAction({
  objectType: objConsentRecord,
  apiName: "revoke-consent",
  displayName: "Revoke Consent",
  description: "Revoke an active consent record, setting the revokedAt timestamp and halting any robot-assist permissions.",
  status: "active",
  parameterConfiguration: {
    consentId: reqStr(),
    consentType: reqStr(),
    grantedAt: reqTs(),
    revokedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-entry",
  displayName: "Seal Audit Entry",
  description: "Seal an audit ledger entry as immutable, preventing further modification and ensuring compliance traceability.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    eventType: reqStr(),
    eventTimestamp: reqTs(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
