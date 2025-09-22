import { songStatsRoutes } from "@app/router/song";
import { userStatsRoute } from "@app/router/user";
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
            ...songStatsRoutes
        ]
    }
];