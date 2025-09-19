import { routes as bannerRoutes } from "@app/router/banner";
import { routes as userRoutes } from "@app/router/user";
import { routes as songRoutes } from "@app/router/song";
import { routes as subscriptionRoutes } from "@app/router/subscription";
import { RouteObject, Link } from "react-router-dom";
import styles from "./styles.module.css";
import classNames from "classnames/bind";

const cx = classNames.bind(styles);

export const manageRoutes: RouteObject[] = [
    {
        path: "manage",
        children: [
            {
                element: <>
                    <div className={cx("section")}>
                        <h1>Manage</h1>
                        <p>Manage content on streaming service</p>
                    </div>
                    <div className={cx("manage")}>
                        <Link to="banners" className={cx("card")}>
                            <span className={cx("icon")}>ad</span>
                            <h1>Banners</h1>
                        </Link>
                        <Link to="subscription-plans" className={cx("card")}>
                            <span className={cx("icon")}>subscriptions</span>
                            <h1>Subscription plans</h1>
                        </Link>
                        <Link to="users" className={cx("card")}>
                            <span className={cx("icon")}>group</span>
                            <h1>Users</h1>
                        </Link>
                        <Link to="genres" className={cx("card")}>
                            <span className={cx("icon")}>genres</span>
                            <h1>Genres</h1>
                        </Link>
                        <Link to="albums" className={cx("card")}>
                            <span className={cx("icon")}>album</span>
                            <h1>Albums</h1>
                        </Link>
                        <Link to="songs" className={cx("card")}>
                            <span className={cx("icon")}>music_note</span>
                            <h1>Songs</h1>
                        </Link>
                    </div>
                </>,
                index: true,
            },
            ...bannerRoutes,
            ...subscriptionRoutes,
            ...userRoutes,
            ...songRoutes,
        ]
    }
];