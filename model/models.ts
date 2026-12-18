import localVarRequest from 'request';

export * from './addPipelineAppRequest';
export * from './addon';
export * from './addonApp';
export * from './addonAttachment';
export * from './addonBilledPrice';
export * from './addonInfoAttachment';
export * from './addonPlan';
export * from './addonPlanCatalogItem';
export * from './addonPlanPrice';
export * from './addonService';
export * from './addonServiceCatalogItem';
export * from './addonServiceCategory';
export * from './addonWithAttachments';
export * from './app';
export * from './appBuildpack';
export * from './appFormationValue';
export * from './appMeResponse';
export * from './appPipeline';
export * from './appTeam';
export * from './attachmentAddon';
export * from './build';
export * from './buildBuildpacksInner';
export * from './buildSlug';
export * from './buildSourceBlob';
export * from './buildUser';
export * from './buildpackInstallation';
export * from './buildpackInstallationBuildpack';
export * from './collaborator';
export * from './collaboratorApp';
export * from './collaboratorUser';
export * from './connectAppGithubRequest';
export * from './createAddonAttachmentRequest';
export * from './createAddonRequest';
export * from './createAppRequest';
export * from './createDomainRequest';
export * from './createNamespace410Response';
export * from './createNamespaceRequest';
export * from './createPipelinePromotionRequest';
export * from './createPipelinePromotionRequestSource';
export * from './createPipelinePromotionRequestTargetsInner';
export * from './createPipelineRequest';
export * from './deployment';
export * from './deploymentBuild';
export * from './domain';
export * from './domainApp';
export * from './domainSniEndpoint';
export * from './dyno';
export * from './dynoExecRequest';
export * from './dynoExecResponse';
export * from './dynoRunRequest';
export * from './dynoRunResponse';
export * from './dynoRunTicketResponse';
export * from './enableAppGithubAutoDeployRequest';
export * from './errorResponse';
export * from './execOutput';
export * from './formationBatchUpdateRequest';
export * from './formationUpdate';
export * from './getPipelineDiff200Response';
export * from './getPipelineDiff200ResponseDiffsInner';
export * from './getPipelineDiff200ResponseDiffsInnerCommitsInner';
export * from './getPipelineDiff200ResponseSource';
export * from './meApp';
export * from './meTeam';
export * from './namespace';
export * from './namespaceActor';
export * from './namespaceTeam';
export * from './oidcLoginResponse';
export * from './oidcLoginResponseSpec';
export * from './oidcLoginResponseStatus';
export * from './pipeline';
export * from './pipelineEnvironmentsInner';
export * from './pipelinePromotion';
export * from './pipelineTeam';
export * from './process';
export * from './promotionPipeline';
export * from './promotionSource';
export * from './promotionSourceApp';
export * from './promotionTarget';
export * from './promotionTargetApp';
export * from './promotionTargetPromotion';
export * from './team';
export * from './transferAddonBillingRequest';
export * from './transferAddonBillingRequestBillingEntity';
export * from './updateAddonRequest';
export * from './updateAppRequest';
export * from './updateBuildpacksRequest';
export * from './updateBuildpacksRequestUpdatesInner';
export * from './updateDomainRequest';
export * from './validationErrors';

import * as fs from 'fs';

export interface RequestDetailedFile {
    value: Buffer;
    options?: {
        filename?: string;
        contentType?: string;
    }
}

export type RequestFile = string | Buffer | fs.ReadStream | RequestDetailedFile;


import { AddPipelineAppRequest } from './addPipelineAppRequest';
import { Addon } from './addon';
import { AddonApp } from './addonApp';
import { AddonAttachment } from './addonAttachment';
import { AddonBilledPrice } from './addonBilledPrice';
import { AddonInfoAttachment } from './addonInfoAttachment';
import { AddonPlan } from './addonPlan';
import { AddonPlanCatalogItem } from './addonPlanCatalogItem';
import { AddonPlanPrice } from './addonPlanPrice';
import { AddonService } from './addonService';
import { AddonServiceCatalogItem } from './addonServiceCatalogItem';
import { AddonServiceCategory } from './addonServiceCategory';
import { AddonWithAttachments } from './addonWithAttachments';
import { App } from './app';
import { AppBuildpack } from './appBuildpack';
import { AppFormationValue } from './appFormationValue';
import { AppMeResponse } from './appMeResponse';
import { AppPipeline } from './appPipeline';
import { AppTeam } from './appTeam';
import { AttachmentAddon } from './attachmentAddon';
import { Build } from './build';
import { BuildBuildpacksInner } from './buildBuildpacksInner';
import { BuildSlug } from './buildSlug';
import { BuildSourceBlob } from './buildSourceBlob';
import { BuildUser } from './buildUser';
import { BuildpackInstallation } from './buildpackInstallation';
import { BuildpackInstallationBuildpack } from './buildpackInstallationBuildpack';
import { Collaborator } from './collaborator';
import { CollaboratorApp } from './collaboratorApp';
import { CollaboratorUser } from './collaboratorUser';
import { ConnectAppGithubRequest } from './connectAppGithubRequest';
import { CreateAddonAttachmentRequest } from './createAddonAttachmentRequest';
import { CreateAddonRequest } from './createAddonRequest';
import { CreateAppRequest } from './createAppRequest';
import { CreateDomainRequest } from './createDomainRequest';
import { CreateNamespace410Response } from './createNamespace410Response';
import { CreateNamespaceRequest } from './createNamespaceRequest';
import { CreatePipelinePromotionRequest } from './createPipelinePromotionRequest';
import { CreatePipelinePromotionRequestSource } from './createPipelinePromotionRequestSource';
import { CreatePipelinePromotionRequestTargetsInner } from './createPipelinePromotionRequestTargetsInner';
import { CreatePipelineRequest } from './createPipelineRequest';
import { Deployment } from './deployment';
import { DeploymentBuild } from './deploymentBuild';
import { Domain } from './domain';
import { DomainApp } from './domainApp';
import { DomainSniEndpoint } from './domainSniEndpoint';
import { Dyno } from './dyno';
import { DynoExecRequest } from './dynoExecRequest';
import { DynoExecResponse } from './dynoExecResponse';
import { DynoRunRequest } from './dynoRunRequest';
import { DynoRunResponse } from './dynoRunResponse';
import { DynoRunTicketResponse } from './dynoRunTicketResponse';
import { EnableAppGithubAutoDeployRequest } from './enableAppGithubAutoDeployRequest';
import { ErrorResponse } from './errorResponse';
import { ExecOutput } from './execOutput';
import { FormationBatchUpdateRequest } from './formationBatchUpdateRequest';
import { FormationUpdate } from './formationUpdate';
import { GetPipelineDiff200Response } from './getPipelineDiff200Response';
import { GetPipelineDiff200ResponseDiffsInner } from './getPipelineDiff200ResponseDiffsInner';
import { GetPipelineDiff200ResponseDiffsInnerCommitsInner } from './getPipelineDiff200ResponseDiffsInnerCommitsInner';
import { GetPipelineDiff200ResponseSource } from './getPipelineDiff200ResponseSource';
import { MeApp } from './meApp';
import { MeTeam } from './meTeam';
import { Namespace } from './namespace';
import { NamespaceActor } from './namespaceActor';
import { NamespaceTeam } from './namespaceTeam';
import { OidcLoginResponse } from './oidcLoginResponse';
import { OidcLoginResponseSpec } from './oidcLoginResponseSpec';
import { OidcLoginResponseStatus } from './oidcLoginResponseStatus';
import { Pipeline } from './pipeline';
import { PipelineEnvironmentsInner } from './pipelineEnvironmentsInner';
import { PipelinePromotion } from './pipelinePromotion';
import { PipelineTeam } from './pipelineTeam';
import { Process } from './process';
import { PromotionPipeline } from './promotionPipeline';
import { PromotionSource } from './promotionSource';
import { PromotionSourceApp } from './promotionSourceApp';
import { PromotionTarget } from './promotionTarget';
import { PromotionTargetApp } from './promotionTargetApp';
import { PromotionTargetPromotion } from './promotionTargetPromotion';
import { Team } from './team';
import { TransferAddonBillingRequest } from './transferAddonBillingRequest';
import { TransferAddonBillingRequestBillingEntity } from './transferAddonBillingRequestBillingEntity';
import { UpdateAddonRequest } from './updateAddonRequest';
import { UpdateAppRequest } from './updateAppRequest';
import { UpdateBuildpacksRequest } from './updateBuildpacksRequest';
import { UpdateBuildpacksRequestUpdatesInner } from './updateBuildpacksRequestUpdatesInner';
import { UpdateDomainRequest } from './updateDomainRequest';
import { ValidationErrors } from './validationErrors';

/* tslint:disable:no-unused-variable */
let primitives = [
                    "string",
                    "boolean",
                    "double",
                    "integer",
                    "long",
                    "float",
                    "number",
                    "any"
                 ];

let enumsMap: {[index: string]: any} = {
        "AddPipelineAppRequest.StageEnum": AddPipelineAppRequest.StageEnum,
        "Addon.StateEnum": Addon.StateEnum,
        "AddonAttachment.StateEnum": AddonAttachment.StateEnum,
        "AddonInfoAttachment.StateEnum": AddonInfoAttachment.StateEnum,
        "AddonWithAttachments.StateEnum": AddonWithAttachments.StateEnum,
        "Build.StateEnum": Build.StateEnum,
        "Deployment.StateEnum": Deployment.StateEnum,
        "Domain.KindEnum": Domain.KindEnum,
        "Domain.StatusEnum": Domain.StatusEnum,
        "GetPipelineDiff200ResponseDiffsInner.StatusEnum": GetPipelineDiff200ResponseDiffsInner.StatusEnum,
        "PipelineEnvironmentsInner.KindEnum": PipelineEnvironmentsInner.KindEnum,
        "PipelinePromotion.StatusEnum": PipelinePromotion.StatusEnum,
        "PromotionTarget.StatusEnum": PromotionTarget.StatusEnum,
}

let typeMap: {[index: string]: any} = {
    "AddPipelineAppRequest": AddPipelineAppRequest,
    "Addon": Addon,
    "AddonApp": AddonApp,
    "AddonAttachment": AddonAttachment,
    "AddonBilledPrice": AddonBilledPrice,
    "AddonInfoAttachment": AddonInfoAttachment,
    "AddonPlan": AddonPlan,
    "AddonPlanCatalogItem": AddonPlanCatalogItem,
    "AddonPlanPrice": AddonPlanPrice,
    "AddonService": AddonService,
    "AddonServiceCatalogItem": AddonServiceCatalogItem,
    "AddonServiceCategory": AddonServiceCategory,
    "AddonWithAttachments": AddonWithAttachments,
    "App": App,
    "AppBuildpack": AppBuildpack,
    "AppFormationValue": AppFormationValue,
    "AppMeResponse": AppMeResponse,
    "AppPipeline": AppPipeline,
    "AppTeam": AppTeam,
    "AttachmentAddon": AttachmentAddon,
    "Build": Build,
    "BuildBuildpacksInner": BuildBuildpacksInner,
    "BuildSlug": BuildSlug,
    "BuildSourceBlob": BuildSourceBlob,
    "BuildUser": BuildUser,
    "BuildpackInstallation": BuildpackInstallation,
    "BuildpackInstallationBuildpack": BuildpackInstallationBuildpack,
    "Collaborator": Collaborator,
    "CollaboratorApp": CollaboratorApp,
    "CollaboratorUser": CollaboratorUser,
    "ConnectAppGithubRequest": ConnectAppGithubRequest,
    "CreateAddonAttachmentRequest": CreateAddonAttachmentRequest,
    "CreateAddonRequest": CreateAddonRequest,
    "CreateAppRequest": CreateAppRequest,
    "CreateDomainRequest": CreateDomainRequest,
    "CreateNamespace410Response": CreateNamespace410Response,
    "CreateNamespaceRequest": CreateNamespaceRequest,
    "CreatePipelinePromotionRequest": CreatePipelinePromotionRequest,
    "CreatePipelinePromotionRequestSource": CreatePipelinePromotionRequestSource,
    "CreatePipelinePromotionRequestTargetsInner": CreatePipelinePromotionRequestTargetsInner,
    "CreatePipelineRequest": CreatePipelineRequest,
    "Deployment": Deployment,
    "DeploymentBuild": DeploymentBuild,
    "Domain": Domain,
    "DomainApp": DomainApp,
    "DomainSniEndpoint": DomainSniEndpoint,
    "Dyno": Dyno,
    "DynoExecRequest": DynoExecRequest,
    "DynoExecResponse": DynoExecResponse,
    "DynoRunRequest": DynoRunRequest,
    "DynoRunResponse": DynoRunResponse,
    "DynoRunTicketResponse": DynoRunTicketResponse,
    "EnableAppGithubAutoDeployRequest": EnableAppGithubAutoDeployRequest,
    "ErrorResponse": ErrorResponse,
    "ExecOutput": ExecOutput,
    "FormationBatchUpdateRequest": FormationBatchUpdateRequest,
    "FormationUpdate": FormationUpdate,
    "GetPipelineDiff200Response": GetPipelineDiff200Response,
    "GetPipelineDiff200ResponseDiffsInner": GetPipelineDiff200ResponseDiffsInner,
    "GetPipelineDiff200ResponseDiffsInnerCommitsInner": GetPipelineDiff200ResponseDiffsInnerCommitsInner,
    "GetPipelineDiff200ResponseSource": GetPipelineDiff200ResponseSource,
    "MeApp": MeApp,
    "MeTeam": MeTeam,
    "Namespace": Namespace,
    "NamespaceActor": NamespaceActor,
    "NamespaceTeam": NamespaceTeam,
    "OidcLoginResponse": OidcLoginResponse,
    "OidcLoginResponseSpec": OidcLoginResponseSpec,
    "OidcLoginResponseStatus": OidcLoginResponseStatus,
    "Pipeline": Pipeline,
    "PipelineEnvironmentsInner": PipelineEnvironmentsInner,
    "PipelinePromotion": PipelinePromotion,
    "PipelineTeam": PipelineTeam,
    "Process": Process,
    "PromotionPipeline": PromotionPipeline,
    "PromotionSource": PromotionSource,
    "PromotionSourceApp": PromotionSourceApp,
    "PromotionTarget": PromotionTarget,
    "PromotionTargetApp": PromotionTargetApp,
    "PromotionTargetPromotion": PromotionTargetPromotion,
    "Team": Team,
    "TransferAddonBillingRequest": TransferAddonBillingRequest,
    "TransferAddonBillingRequestBillingEntity": TransferAddonBillingRequestBillingEntity,
    "UpdateAddonRequest": UpdateAddonRequest,
    "UpdateAppRequest": UpdateAppRequest,
    "UpdateBuildpacksRequest": UpdateBuildpacksRequest,
    "UpdateBuildpacksRequestUpdatesInner": UpdateBuildpacksRequestUpdatesInner,
    "UpdateDomainRequest": UpdateDomainRequest,
    "ValidationErrors": ValidationErrors,
}

// Check if a string starts with another string without using es6 features
function startsWith(str: string, match: string): boolean {
    return str.substring(0, match.length) === match;
}

// Check if a string ends with another string without using es6 features
function endsWith(str: string, match: string): boolean {
    return str.length >= match.length && str.substring(str.length - match.length) === match;
}

const nullableSuffix = " | null";
const optionalSuffix = " | undefined";
const arrayPrefix = "Array<";
const arraySuffix = ">";
const mapPrefix = "{ [key: string]: ";
const mapSuffix = "; }";

export class ObjectSerializer {
    public static findCorrectType(data: any, expectedType: string) {
        if (data == undefined) {
            return expectedType;
        } else if (primitives.indexOf(expectedType.toLowerCase()) !== -1) {
            return expectedType;
        } else if (expectedType === "Date") {
            return expectedType;
        } else {
            if (enumsMap[expectedType]) {
                return expectedType;
            }

            if (!typeMap[expectedType]) {
                return expectedType; // w/e we don't know the type
            }

            // Check the discriminator
            let discriminatorProperty = typeMap[expectedType].discriminator;
            if (discriminatorProperty == null) {
                return expectedType; // the type does not have a discriminator. use it.
            } else {
                if (data[discriminatorProperty]) {
                    var discriminatorType = data[discriminatorProperty];
                    if(typeMap[discriminatorType]){
                        return discriminatorType; // use the type given in the discriminator
                    } else {
                        return expectedType; // discriminator did not map to a type
                    }
                } else {
                    return expectedType; // discriminator was not present (or an empty string)
                }
            }
        }
    }

    public static serialize(data: any, type: string): any {
        if (data == undefined) {
            return data;
        } else if (primitives.indexOf(type.toLowerCase()) !== -1) {
            return data;
        } else if (endsWith(type, nullableSuffix)) {
            let subType: string = type.slice(0, -nullableSuffix.length); // Type | null => Type
            return ObjectSerializer.serialize(data, subType);
        } else if (endsWith(type, optionalSuffix)) {
            let subType: string = type.slice(0, -optionalSuffix.length); // Type | undefined => Type
            return ObjectSerializer.serialize(data, subType);
        } else if (startsWith(type, arrayPrefix)) {
            let subType: string = type.slice(arrayPrefix.length, -arraySuffix.length); // Array<Type> => Type
            let transformedData: any[] = [];
            for (let index = 0; index < data.length; index++) {
                let datum = data[index];
                transformedData.push(ObjectSerializer.serialize(datum, subType));
            }
            return transformedData;
        } else if (startsWith(type, mapPrefix)) {
            let subType: string = type.slice(mapPrefix.length, -mapSuffix.length); // { [key: string]: Type; } => Type
            let transformedData: { [key: string]: any } = {};
            for (let key in data) {
                transformedData[key] = ObjectSerializer.serialize(
                    data[key],
                    subType,
                );
            }
            return transformedData;
        } else if (type === "Date") {
            return data.toISOString();
        } else {
            if (enumsMap[type]) {
                return data;
            }
            if (!typeMap[type]) { // in case we dont know the type
                return data;
            }

            // Get the actual type of this object
            type = this.findCorrectType(data, type);

            // get the map for the correct type.
            let attributeTypes = typeMap[type].getAttributeTypeMap();
            let instance: {[index: string]: any} = {};
            for (let index = 0; index < attributeTypes.length; index++) {
                let attributeType = attributeTypes[index];
                instance[attributeType.baseName] = ObjectSerializer.serialize(data[attributeType.name], attributeType.type);
            }
            return instance;
        }
    }

    public static deserialize(data: any, type: string): any {
        // polymorphism may change the actual type.
        type = ObjectSerializer.findCorrectType(data, type);
        if (data == undefined) {
            return data;
        } else if (primitives.indexOf(type.toLowerCase()) !== -1) {
            return data;
        } else if (endsWith(type, nullableSuffix)) {
            let subType: string = type.slice(0, -nullableSuffix.length); // Type | null => Type
            return ObjectSerializer.deserialize(data, subType);
        } else if (endsWith(type, optionalSuffix)) {
            let subType: string = type.slice(0, -optionalSuffix.length); // Type | undefined => Type
            return ObjectSerializer.deserialize(data, subType);
        } else if (startsWith(type, arrayPrefix)) {
            let subType: string = type.slice(arrayPrefix.length, -arraySuffix.length); // Array<Type> => Type
            let transformedData: any[] = [];
            for (let index = 0; index < data.length; index++) {
                let datum = data[index];
                transformedData.push(ObjectSerializer.deserialize(datum, subType));
            }
            return transformedData;
        } else if (startsWith(type, mapPrefix)) {
            let subType: string = type.slice(mapPrefix.length, -mapSuffix.length); // { [key: string]: Type; } => Type
            let transformedData: { [key: string]: any } = {};
            for (let key in data) {
                transformedData[key] = ObjectSerializer.deserialize(
                    data[key],
                    subType,
                );
            }
            return transformedData;
        } else if (type === "Date") {
            return new Date(data);
        } else {
            if (enumsMap[type]) {// is Enum
                return data;
            }

            if (!typeMap[type]) { // dont know the type
                return data;
            }
            let instance = new typeMap[type]();
            let attributeTypes = typeMap[type].getAttributeTypeMap();
            for (let index = 0; index < attributeTypes.length; index++) {
                let attributeType = attributeTypes[index];
                instance[attributeType.name] = ObjectSerializer.deserialize(data[attributeType.baseName], attributeType.type);
            }
            return instance;
        }
    }
}

export interface Authentication {
    /**
    * Apply authentication settings to header and query params.
    */
    applyToRequest(requestOptions: localVarRequest.Options): Promise<void> | void;
}

export class HttpBasicAuth implements Authentication {
    public username: string = '';
    public password: string = '';

    applyToRequest(requestOptions: localVarRequest.Options): void {
        requestOptions.auth = {
            username: this.username, password: this.password
        }
    }
}

export class HttpBearerAuth implements Authentication {
    public accessToken: string | (() => string) = '';

    applyToRequest(requestOptions: localVarRequest.Options): void {
        if (requestOptions && requestOptions.headers) {
            const accessToken = typeof this.accessToken === 'function'
                            ? this.accessToken()
                            : this.accessToken;
            requestOptions.headers["Authorization"] = "Bearer " + accessToken;
        }
    }
}

export class ApiKeyAuth implements Authentication {
    public apiKey: string = '';

    constructor(private location: string, private paramName: string) {
    }

    applyToRequest(requestOptions: localVarRequest.Options): void {
        if (this.location == "query") {
            (<any>requestOptions.qs)[this.paramName] = this.apiKey;
        } else if (this.location == "header" && requestOptions && requestOptions.headers) {
            requestOptions.headers[this.paramName] = this.apiKey;
        } else if (this.location == 'cookie' && requestOptions && requestOptions.headers) {
            if (requestOptions.headers['Cookie']) {
                requestOptions.headers['Cookie'] += '; ' + this.paramName + '=' + encodeURIComponent(this.apiKey);
            }
            else {
                requestOptions.headers['Cookie'] = this.paramName + '=' + encodeURIComponent(this.apiKey);
            }
        }
    }
}

export class OAuth implements Authentication {
    public accessToken: string = '';

    applyToRequest(requestOptions: localVarRequest.Options): void {
        if (requestOptions && requestOptions.headers) {
            requestOptions.headers["Authorization"] = "Bearer " + this.accessToken;
        }
    }
}

export class VoidAuth implements Authentication {
    public username: string = '';
    public password: string = '';

    applyToRequest(_: localVarRequest.Options): void {
        // Do nothing
    }
}

export type Interceptor = (requestOptions: localVarRequest.Options) => (Promise<void> | void);
