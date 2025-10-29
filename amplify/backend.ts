import { defineBackend } from "@aws-amplify/backend";
import { data } from "./data/resource";
import { testApiFunction } from "./functions/test-api/resource";
import {
  AuthorizationType,
  Cors,
  LambdaIntegration,
  RestApi,
} from "aws-cdk-lib/aws-apigateway";
import { Stack } from "aws-cdk-lib";

/**
 * @see https://docs.amplify.aws/react/build-a-backend/ to add storage, functions, and more
 */
const backend = defineBackend({
  data,
  testApiFunction,
});

const apiStack = backend.createStack("test-api-stack");

const testRestApi = new RestApi(apiStack, "RestApi", {
  restApiName: "testRestApi",
  deploy: true,
  deployOptions: {
    stageName: "dev",
  },
  defaultCorsPreflightOptions: {
    allowOrigins: Cors.ALL_ORIGINS, // Restrict this to domains you trust
    allowMethods: Cors.ALL_METHODS, // Specify only the methods you need to allow
    allowHeaders: Cors.DEFAULT_HEADERS, // Specify only the headers you need to allow
  },
});

const lambdaIntegration = new LambdaIntegration(
  backend.testApiFunction.resources.lambda
);

const itemsPath = testRestApi.root.addResource("items", {
  defaultMethodOptions: {
    authorizationType: AuthorizationType.NONE,
  },
});

itemsPath.addMethod("GET", lambdaIntegration);
itemsPath.addMethod("POST", lambdaIntegration);
itemsPath.addMethod("DELETE", lambdaIntegration);
itemsPath.addMethod("PUT", lambdaIntegration);

itemsPath.addProxy({
  anyMethod: true,
  defaultIntegration: lambdaIntegration,
});

backend.addOutput({
  custom: {
    API: {
      [testRestApi.restApiName]: {
        endpoint: testRestApi.url,
        region: Stack.of(testRestApi).region,
        apiName: testRestApi.restApiName,
      },
    },
  },
});
