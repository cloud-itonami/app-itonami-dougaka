import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateRenderGraphSpec {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    audioSampleRate: {
      displayName: 'AudioSampleRate';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    codec: {
      displayName: 'Codec';
      multiplicity: false;
      nullable: false;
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
    graphSpecId: {
      displayName: 'GraphSpecId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isServerSide: {
      displayName: 'IsServerSide';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    planId: {
      displayName: 'PlanId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    resolutionHeight: {
      displayName: 'ResolutionHeight';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    resolutionWidth: {
      displayName: 'ResolutionWidth';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
  };

  /**
   * Modifies codec, resolution, or audio parameters of an existing render graph specification.
   */
  export interface Params {
    readonly audioSampleRate?: ActionParam.PrimitiveType<'integer'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly codec: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly graphSpecId: ActionParam.PrimitiveType<'string'>;

    readonly isServerSide?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly planId?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly resolutionHeight: ActionParam.PrimitiveType<'integer'>;

    readonly resolutionWidth: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Modifies codec, resolution, or audio parameters of an existing render graph specification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateRenderGraphSpec.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateRenderGraphSpec.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Modifies codec, resolution, or audio parameters of an existing render graph specification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [audioSampleRate]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} codec
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} graphSpecId
 * @param {ActionParam.PrimitiveType<"boolean">} [isServerSide]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [planId]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} resolutionHeight
 * @param {ActionParam.PrimitiveType<"integer">} resolutionWidth
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateRenderGraphSpec extends ActionDefinition<updateRenderGraphSpec.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateRenderGraphSpec';
    description: 'Modifies codec, resolution, or audio parameters of an existing render graph specification.';
    displayName: 'Update Render Graph Spec';
    modifiedEntities: {
      RenderGraphSpec: {
        created: true;
        modified: false;
      };
    };
    parameters: updateRenderGraphSpec.ParamsDefinition;
    rid: 'ri.action.update-render-graph-spec';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-render-graph-spec';

    signatures: updateRenderGraphSpec.Signatures;
  };
  apiName: 'updateRenderGraphSpec';
  type: 'action';
  unsanitizedApiName: 'update-render-graph-spec';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateRenderGraphSpec: updateRenderGraphSpec = {
  apiName: 'updateRenderGraphSpec',
  type: 'action',
  unsanitizedApiName: 'update-render-graph-spec',
  osdkMetadata: $osdkMetadata,
};
