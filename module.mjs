// @ts-check
import { appRoot } from "@prisma/composer";
import nodejsService from "./service.mjs";

export default appRoot("test", ({ provision }) => {
  provision(nodejsService);
});
