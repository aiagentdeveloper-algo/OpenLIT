import { getTraceHierarchy } from "@/lib/platform/traces/read";
import { withRouteAccess } from "@/lib/access/route-access";

async function GETHandler(request: Request, context: any) {
	const { id } = context.params || {};

	if (!id) {
		return Response.json("No span id provided", {
			status: 400,
		});
	}

	const traceId = new URL(request.url).searchParams.get("traceId") || undefined;
	const res: any = await getTraceHierarchy(id, { traceId });
	return Response.json(res);
}

export const GET = withRouteAccess("traces.read", GETHandler, { requireDbConfig: true });
