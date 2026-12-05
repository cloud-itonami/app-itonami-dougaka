import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { VideoProject } from './VideoProject.js';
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

export namespace ClipRenderJob {
  export type PropertyKeys = 'jobId' | 'projectId' | 'prompt' | 'status';

  export interface Links {
    readonly project: $SingleLinkAccessor<VideoProject>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ジョブ ID'
     */
    readonly jobId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'プロジェクト ID'
     */
    readonly projectId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'プロンプト'
     */
    readonly prompt: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: '生成状況'
     */
    readonly status: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ClipRenderJob, ClipRenderJob.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ClipRenderJob.Props = keyof ClipRenderJob.Props,
  > = $Osdk.Instance<ClipRenderJob, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ClipRenderJob.Props = keyof ClipRenderJob.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ClipRenderJob extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ClipRenderJob';
  primaryKeyApiName: 'jobId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ClipRenderJob.ObjectSet;
    props: ClipRenderJob.Props;
    linksType: ClipRenderJob.Links;
    strictProps: ClipRenderJob.StrictProps;
    requiredProps: 'jobId';
    apiName: 'ClipRenderJob';
    description: undefined;
    displayName: 'クリップ生成ジョブ';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      project: $ObjectMetadata.Link<VideoProject, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'jobId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ジョブ ID'
       */
      jobId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'プロジェクト ID'
       */
      projectId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'プロンプト'
       */
      prompt: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: '生成状況'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ClipRenderJob';
    status: 'ACTIVE';
    titleProperty: 'jobId';
    type: 'object';
    visibility: undefined;
  };
}

export const ClipRenderJob = {
  type: 'object',
  apiName: 'ClipRenderJob',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'jobId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ClipRenderJob',
  },
} satisfies ClipRenderJob & { internalDoNotUseMetadata: { rid: string } } as ClipRenderJob;
