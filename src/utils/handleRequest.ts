import { ActionFunction } from "react-router-dom";

export type HttpMethod = "GET" | "POST" | "DELETE" | "PUT";

/**
 * HTTP method switch for `react-router-dom`.
 */
export function handleRequest(methods: { [x in HttpMethod]?: ActionFunction }): ActionFunction {
    return (args) => {
        const childAction = methods[args.request.method as HttpMethod];
        if (childAction == null) return new Response(JSON.stringify({ message: "Method not allowed" }), { status: 405 });
        return childAction(args);
    };
}