import { manageBannerRoute } from "@app/router/banner";
import { manageUsersRoute } from "@app/router/user";
import { manageSongsRoutes } from "@app/router/song";
import { manageSubscriptionRoute } from "@app/router/subscription";
import { RouteObject, Link } from "react-router-dom";
import { ManageIndex } from "./components.internal.js";
import styles from "./styles.module.css";
import classNames from "classnames/bind";

const cx = classNames.bind(styles);

export const manageRoutes: RouteObject[] = [
    {
        path: "manage",
        children: [
            {
                index: true,
                Component: ManageIndex,
            },
            manageBannerRoute,
            manageSubscriptionRoute,
            manageUsersRoute,
            ...manageSongsRoutes,
        ]
    }
];