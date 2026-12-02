import config from "@payload-config";
import { getPayload } from "payload";

export const getPayloadClient = () => getPayload({ config });

export async function getPage(slug: string) {
  const payload = await getPayloadClient();
  const { docs } = await payload.find({ collection: "pages", where: { slug: { equals: slug } }, limit: 1, depth: 2 });
  return docs[0] ?? null;
}

export async function getGlobals() {
  const payload = await getPayloadClient();
  const [header, footer] = await Promise.all([payload.findGlobal({ slug: "header", depth: 1 }), payload.findGlobal({ slug: "footer", depth: 1 })]);
  return { header, footer };
}
