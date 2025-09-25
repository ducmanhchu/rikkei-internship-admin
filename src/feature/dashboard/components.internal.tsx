import { GraphDataEntry, GraphContainer, PieGraph, GraphLegends } from "@app/component/graph";
import { PeriodicLoad } from "@app/component/lazy";
import { Moment } from "@app/component/value";
import { user, subscription, song } from "@app/feature";
import { Link, useNavigate } from "react-router-dom";
import styles from "./styles.module.css";
import classNames from "classnames/bind";

const cx = classNames.bind(styles);

export function Dashboard() {
    return <>
        <div className={cx("section")}>
            <h1>Dashboard</h1>
            <p>Welcome to administrators' dashboard!</p>
        </div>
        <div className={cx("card-grid")}>
            <Link to="stats" className={cx("card")}>
                <span className={cx("icon")}>analytics</span>
                <h1>Stats</h1>
            </Link>
            <Link to="manage" className={cx("card")}>
                <span className={cx("icon")}>database</span>
                <h1>Manage</h1>
            </Link>
        </div>
    </>;
}

export function ManageIndex() {
    return <>
        <div className={cx("section")}>
            <h1>Manage</h1>
            <p>Manage content on streaming service</p>
        </div>
        <div className={cx("card-grid")}>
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
    </>;
}

export function StatsIndex() {
    const navigate = useNavigate();

    return <>
        <div className={cx("section")}>
            <h1>Stats</h1>
            <p>
                View stats of all or individual category. Click on the graph to view details.
            </p>
        </div>
        <PeriodicLoad
            factory={async () => {
                const [userStatus, subsStatus, genresBySong] = await Promise.all([
                    user.rest.getAllUserStatusStats(),
                    subscription.rest.getStatsByStatus(),
                    song.rest.getGenresSongStats()
                ]);

                return { userStatus, subsStatus, genresBySong };
            }}
            loaded={({ userStatus, subsStatus, genresBySong }, lastUpdated) => {
                const userStatusGraph: GraphDataEntry[] = [
                    { label: "Active", value: userStatus.ACTIVE },
                    { label: "Blocked", value: userStatus.BLOCKED },
                    { label: "Verifying", value: userStatus.VERIFY }
                ];
                const subsStatusGraph: GraphDataEntry[] = subsStatus.map(({ name: label, value }) => ({ label, value }));
                const genresBySongGraph: GraphDataEntry[] = genresBySong.map(({ name: label, value }) => ({ label, value }));

                return <>
                    <p style={{ padding: "0 16px" }}>
                        Last updated <Moment utc={lastUpdated} />
                    </p>
                    <div style={{
                        flexGrow: 1,
                        height: 0,
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fill, minmax(400px, 1fr))",
                        gridAutoRows: "400px",
                        gap: "8px",
                        padding: "8px"
                    }}>
                        <GraphContainer
                            title="User administrative status"
                            graph={<PieGraph data={userStatusGraph} />}
                            legends={<GraphLegends series={userStatusGraph} />}
                            onClick={() => navigate("/stats/users")} />
                        <GraphContainer
                            title="Subscription status"
                            graph={<PieGraph data={subsStatusGraph} />}
                            legends={<GraphLegends series={subsStatusGraph} />}
                            onClick={() => navigate("/stats/subscriptions")} />
                        <GraphContainer
                            title="Genres by songs"
                            graph={<PieGraph data={genresBySongGraph} />}
                            legends={<GraphLegends series={genresBySongGraph} />}
                            onClick={() => navigate("/stats/genres")} />
                    </div>
                </>;
            }} />
    </>;
}