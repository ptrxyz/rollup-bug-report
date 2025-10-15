import type { PageServerLoad } from './$types';
import cuid2 from "@paralleldrive/cuid2";

export const load = (async () => {

    console.log(cuid2.init(), cuid2.createId());

    return {};
}) satisfies PageServerLoad;
