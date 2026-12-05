import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createDougakaProject {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    projectId: {
      displayName: 'プロジェクト ID';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    title: {
      displayName: 'タイトル';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  export interface Params {
    readonly projectId: ActionParam.PrimitiveType<'string'>;

    readonly title: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    applyAction<OP extends ApplyActionOptions>(
      args: createDougakaProject.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createDougakaProject.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 *
 * @param {ActionParam.PrimitiveType<"string">} projectId
 * @param {ActionParam.PrimitiveType<"string">} title
 */
export interface createDougakaProject extends ActionDefinition<createDougakaProject.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createDougakaProject';
    description: '';
    displayName: '動画プロジェクトを作成';
    modifiedEntities: {
      VideoProject: {
        created: true;
        modified: false;
      };
    };
    parameters: createDougakaProject.ParamsDefinition;
    rid: 'ri.action.create-dougaka-project';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-dougaka-project';

    signatures: createDougakaProject.Signatures;
  };
  apiName: 'createDougakaProject';
  type: 'action';
  unsanitizedApiName: 'create-dougaka-project';
  osdkMetadata: typeof $osdkMetadata;
}

export const createDougakaProject: createDougakaProject = {
  apiName: 'createDougakaProject',
  type: 'action',
  unsanitizedApiName: 'create-dougaka-project',
  osdkMetadata: $osdkMetadata,
};
