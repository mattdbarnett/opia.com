/**
 * Loads the original opia.com homepage content into Payload.
 *   npm run seed            – only if there is no homepage yet
 *   npm run seed -- --reset – deletes all pages and media first
 */
import { getPayload } from "payload";
import config from "../payload.config";
import { seed } from "./content";

const payload = await getPayload({ config });
payload.logger.info(await seed(payload, { reset: process.argv.includes("--reset") }));
process.exit(0);
