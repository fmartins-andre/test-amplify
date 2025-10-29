import { type ClientSchema, a, defineData } from "@aws-amplify/backend";
import { testApiFunction } from "../functions/test-api/resource";

const schema = a
  .schema({
    Todo: a.model({
      content: a.string(),
    }),
  })
  .authorization((allow) => [
    allow.resource(testApiFunction).to(["query", "mutate"]),
  ]);

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
});
