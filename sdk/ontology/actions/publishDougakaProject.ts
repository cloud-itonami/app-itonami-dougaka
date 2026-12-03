import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { VideoProject } from '../objects/VideoProject.js';

export namespace publishDougakaProject {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToModifyParameter: {
      displayName: 'プロジェクト ID';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<VideoProject>;
    };
    visibility: {
      displayName: '公開範囲';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  export interface Params {
    readonly objectToModifyParameter: ActionParam.ObjectType<VideoProject>;

    readonly visibility: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    applyAction<OP extends ApplyActionOptions>(
      args: publishDougakaProject.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishDougakaProject.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 *
 * @param {ActionParam.ObjectType<VideoProject>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} visibility
 */
export interface publishDougakaProject extends ActionDefinition<publishDougakaProject.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishDougakaProject';
    description: '';
    displayName: '動画の公開を依頼';
    modifiedEntities: {
      VideoProject: {
        created: false;
        modified: true;
      };
    };
    parameters: publishDougakaProject.ParamsDefinition;
    rid: 'ri.action.publish-dougaka-project';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-dougaka-project';

    signatures: publishDougakaProject.Signatures;
  };
  apiName: 'publishDougakaProject';
  type: 'action';
  unsanitizedApiName: 'publish-dougaka-project';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishDougakaProject: publishDougakaProject = {
  apiName: 'publishDougakaProject',
  type: 'action',
  unsanitizedApiName: 'publish-dougaka-project',
  osdkMetadata: $osdkMetadata,
};
