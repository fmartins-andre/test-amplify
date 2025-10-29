import type { APIGatewayProxyHandler } from "aws-lambda";
import { generateClient } from "aws-amplify/data";
import { getAmplifyDataClientConfig } from "@aws-amplify/backend/function/runtime";
import { Amplify } from "aws-amplify";
import { env } from "$amplify/env/test-api-function";
import { Schema } from "../../data/resource";

const { resourceConfig, libraryOptions } =
  await getAmplifyDataClientConfig(env);

Amplify.configure(resourceConfig, libraryOptions);

const client = generateClient<Schema>();

export const handler: APIGatewayProxyHandler = async (
  event,
  context,
  callback
) => {
  console.log("event", event);
  console.log("context", context);
  console.log("callback", callback);

  try {
    return {
      statusCode: 200,
      // Modify the CORS settings below to match your specific requirements
      headers: {
        "Access-Control-Allow-Origin": "*", // Restrict this to domains you trust
        "Access-Control-Allow-Headers": "*", // Specify only the headers you need to allow
      },
      body: JSON.stringify({
        message: "Hello from test api function!",
        event,
        context,
        callback,
      }),
    };
  } catch (error) {
    return {
      statusCode: 500,
      // Modify the CORS settings below to match your specific requirements
      headers: {
        "Access-Control-Allow-Origin": "*", // Restrict this to domains you trust
        "Access-Control-Allow-Headers": "*", // Specify only the headers you need to allow
      },
      body: JSON.stringify({
        message: "Hello from test api function!",
        error,
      }),
    };
  }
};
