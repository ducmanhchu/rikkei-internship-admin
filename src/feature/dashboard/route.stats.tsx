import { songStatsRoutes } from "@app/router/song";
import { userStatsRoute } from "@app/router/user";
import { subscriptionStatRoute } from "@app/router/subscription";
import { RouteObject } from "react-router-dom";
import { StatsIndex } from "./components.internal.js";

export const statsRoutes: RouteObject[] = [
    {
        path: "stats",
        children: [
            {
                index: true,
                Component: StatsIndex
            },
            userStatsRoute,
            ...songStatsRoutes,
            subscriptionStatRoute
        ]
    }
];