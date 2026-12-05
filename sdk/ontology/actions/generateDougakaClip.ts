import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateDougakaClip {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    projectId: {
      displayName: 'プロジェクト ID';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    prompt: {
      displayName: 'プロンプト';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  export interface Params {
    readonly projectId: ActionParam.PrimitiveType<'string'>;

    readonly prompt: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    applyAction<OP extends ApplyActionOptions>(
      args: generateDougakaClip.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateDougakaClip.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 *
 * @param {ActionParam.PrimitiveType<"string">} projectId
 * @param {ActionParam.PrimitiveType<"string">} prompt
 */
export interface generateDougakaClip extends ActionDefinition<generateDougakaClip.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateDougakaClip';
    description: '';
    displayName: 'クリップ生成を依頼';
    modifiedEntities: {
      ClipRenderJob: {
        created: true;
        modified: false;
      };
    };
    parameters: generateDougakaClip.ParamsDefinition;
    rid: 'ri.action.generate-dougaka-clip';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-dougaka-clip';

    signatures: generateDougakaClip.Signatures;
  };
  apiName: 'generateDougakaClip';
  type: 'action';
  unsanitizedApiName: 'generate-dougaka-clip';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateDougakaClip: generateDougakaClip = {
  apiName: 'generateDougakaClip',
  type: 'action',
  unsanitizedApiName: 'generate-dougaka-clip',
  osdkMetadata: $osdkMetadata,
};
