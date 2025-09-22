import { songStatsRoutes } from "@app/router/song";
import { userStatsRoute } from "@app/router/user";
import { subscriptionStatRoute } from "@app/router/subscription";
import { RouteObject } from "react-router-dom";

export const statsRoutes: RouteObject[] = [
    {
        path: "stats",
        children: [
            {
                index: true,
                Component: () => {
                    return <></>;
                }
            },
            userStatsRoute,
            ...songStatsRoutes,
            subscriptionStatRoute
        ]
    }
];