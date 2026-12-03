import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ClipRenderJob } from './ClipRenderJob.js';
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

export namespace VideoProject {
  export type PropertyKeys = 'projectId' | 'status' | 'title' | 'visibility';

  export interface Links {
    readonly renderJobs: ClipRenderJob.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'プロジェクト ID'
     */
    readonly projectId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: '制作状況'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'タイトル'
     */
    readonly title: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: '公開範囲'
     */
    readonly visibility: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<VideoProject, VideoProject.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VideoProject.Props = keyof VideoProject.Props,
  > = $Osdk.Instance<VideoProject, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VideoProject.Props = keyof VideoProject.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface VideoProject extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'VideoProject';
  primaryKeyApiName: 'projectId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: VideoProject.ObjectSet;
    props: VideoProject.Props;
    linksType: VideoProject.Links;
    strictProps: VideoProject.StrictProps;
    requiredProps: 'projectId';
    apiName: 'VideoProject';
    description: undefined;
    displayName: '動画プロジェクト';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      renderJobs: $ObjectMetadata.Link<ClipRenderJob, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'projectId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'プロジェクト ID'
       */
      projectId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: '制作状況'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'タイトル'
       */
      title: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: '公開範囲'
       */
      visibility: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.VideoProject';
    status: 'ACTIVE';
    titleProperty: 'title';
    type: 'object';
    visibility: undefined;
  };
}

export const VideoProject = {
  type: 'object',
  apiName: 'VideoProject',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'projectId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.VideoProject',
  },
} satisfies VideoProject & { internalDoNotUseMetadata: { rid: string } } as VideoProject;
