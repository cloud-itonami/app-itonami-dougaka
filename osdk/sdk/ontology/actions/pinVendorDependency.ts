import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace pinVendorDependency {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    licenseIdentifier: {
      displayName: 'LicenseIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    packageName: {
      displayName: 'PackageName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pinnedAt: {
      displayName: 'PinnedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    pinnedVersion: {
      displayName: 'PinnedVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    vendorId: {
      displayName: 'VendorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Pins a third-party dependency to an exact version and records the license identifier for compliance tracking.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly licenseIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly packageName: ActionParam.PrimitiveType<'string'>;

    readonly pinnedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly pinnedVersion: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vendorId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Pins a third-party dependency to an exact version and records the license identifier for compliance tracking.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: pinVendorDependency.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<pinVendorDependency.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Pins a third-party dependency to an exact version and records the license identifier for compliance tracking.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} licenseIdentifier
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} packageName
 * @param {ActionParam.PrimitiveType<"timestamp">} [pinnedAt]
 * @param {ActionParam.PrimitiveType<"string">} pinnedVersion
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vendorId
 */
export interface pinVendorDependency extends ActionDefinition<pinVendorDependency.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'pinVendorDependency';
    description: 'Pins a third-party dependency to an exact version and records the license identifier for compliance tracking.';
    displayName: 'Pin Vendor Dependency';
    modifiedEntities: {
      VendorDependency: {
        created: true;
        modified: false;
      };
    };
    parameters: pinVendorDependency.ParamsDefinition;
    rid: 'ri.action.pin-vendor-dependency';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'pin-vendor-dependency';

    signatures: pinVendorDependency.Signatures;
  };
  apiName: 'pinVendorDependency';
  type: 'action';
  unsanitizedApiName: 'pin-vendor-dependency';
  osdkMetadata: typeof $osdkMetadata;
}

export const pinVendorDependency: pinVendorDependency = {
  apiName: 'pinVendorDependency',
  type: 'action',
  unsanitizedApiName: 'pin-vendor-dependency',
  osdkMetadata: $osdkMetadata,
};
