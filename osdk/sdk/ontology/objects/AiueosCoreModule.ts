import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { WasmGuestArtifact } from './WasmGuestArtifact.js';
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

export namespace AiueosCoreModule {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'createdAt'
    | 'dependencyFloor'
    | 'egressPermitted'
    | 'executionMode'
    | 'functionCount'
    | 'governanceStatus'
    | 'isDualMaintenance'
    | 'lastModifiedAt'
    | 'moduleId'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'sourcePath'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly wasmGuestArtifacts: WasmGuestArtifact.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DependencyFloor'
     */
    readonly dependencyFloor: $PropType['string'] | undefined;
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
     *   display name: 'FunctionCount'
     */
    readonly functionCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsDualMaintenance'
     */
    readonly isDualMaintenance: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastModifiedAt'
     */
    readonly lastModifiedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ModuleId'
     */
    readonly moduleId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourcePath'
     */
    readonly sourcePath: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<AiueosCoreModule, AiueosCoreModule.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AiueosCoreModule.Props = keyof AiueosCoreModule.Props,
  > = $Osdk.Instance<AiueosCoreModule, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AiueosCoreModule.Props = keyof AiueosCoreModule.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AiueosCoreModule extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AiueosCoreModule';
  primaryKeyApiName: 'moduleId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AiueosCoreModule.ObjectSet;
    props: AiueosCoreModule.Props;
    linksType: AiueosCoreModule.Links;
    strictProps: AiueosCoreModule.StrictProps;
    requiredProps: 'moduleId';
    apiName: 'AiueosCoreModule';
    description: 'The core ClojureScript module (dougaka_core.cljc) providing pure functions for value models, ingestion, and export shared between kbb and browser.';
    displayName: 'Aiueos Core Module';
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
      wasmGuestArtifacts: $ObjectMetadata.Link<WasmGuestArtifact, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'moduleId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DependencyFloor'
       */
      dependencyFloor: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'FunctionCount'
       */
      functionCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsDualMaintenance'
       */
      isDualMaintenance: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastModifiedAt'
       */
      lastModifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ModuleId'
       */
      moduleId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourcePath'
       */
      sourcePath: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.AiueosCoreModule';
    status: 'ACTIVE';
    titleProperty: 'moduleId';
    type: 'object';
    visibility: undefined;
  };
}

export const AiueosCoreModule = {
  type: 'object',
  apiName: 'AiueosCoreModule',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'moduleId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AiueosCoreModule',
  },
} satisfies AiueosCoreModule & { internalDoNotUseMetadata: { rid: string } } as AiueosCoreModule;
