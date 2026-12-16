import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TimelinePlan } from './TimelinePlan.js';
import type { PublicationRecord } from './PublicationRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace RenderGraphSpec {
  export type PropertyKeys =
    | 'audioSampleRate'
    | 'canonicalTargetId'
    | 'codec'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'graphSpecId'
    | 'isServerSide'
    | 'ontologyVerificationState'
    | 'planId'
    | 'repositoryAnchorId'
    | 'resolutionHeight'
    | 'resolutionWidth'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly publicationRecords: PublicationRecord.ObjectSet;
    readonly timelinePlans: $SingleLinkAccessor<TimelinePlan>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AudioSampleRate'
     */
    readonly audioSampleRate: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Codec'
     */
    readonly codec: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GraphSpecId'
     */
    readonly graphSpecId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'IsServerSide'
     */
    readonly isServerSide: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlanId'
     */
    readonly planId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResolutionHeight'
     */
    readonly resolutionHeight: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResolutionWidth'
     */
    readonly resolutionWidth: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RenderGraphSpec, RenderGraphSpec.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RenderGraphSpec.Props = keyof RenderGraphSpec.Props,
  > = $Osdk.Instance<RenderGraphSpec, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RenderGraphSpec.Props = keyof RenderGraphSpec.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RenderGraphSpec extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RenderGraphSpec';
  primaryKeyApiName: 'graphSpecId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RenderGraphSpec.ObjectSet;
    props: RenderGraphSpec.Props;
    linksType: RenderGraphSpec.Links;
    strictProps: RenderGraphSpec.StrictProps;
    requiredProps: 'graphSpecId';
    apiName: 'RenderGraphSpec';
    description: 'A specification defining the ffmpeg render graph topology for assembling media segments into final output.';
    displayName: 'Render Graph Specification';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      publicationRecords: $ObjectMetadata.Link<PublicationRecord, true>;
      timelinePlans: $ObjectMetadata.Link<TimelinePlan, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'graphSpecId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AudioSampleRate'
       */
      audioSampleRate: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Codec'
       */
      codec: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GraphSpecId'
       */
      graphSpecId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsServerSide'
       */
      isServerSide: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlanId'
       */
      planId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResolutionHeight'
       */
      resolutionHeight: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResolutionWidth'
       */
      resolutionWidth: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.RenderGraphSpec';
    status: 'ACTIVE';
    titleProperty: 'graphSpecId';
    type: 'object';
    visibility: undefined;
  };
}

export const RenderGraphSpec = {
  type: 'object',
  apiName: 'RenderGraphSpec',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'graphSpecId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RenderGraphSpec',
  },
} satisfies RenderGraphSpec & { internalDoNotUseMetadata: { rid: string } } as RenderGraphSpec;
