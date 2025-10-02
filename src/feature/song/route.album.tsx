import { IconButton, MultipartButton } from "@app/component/button";
import { HeaderLayout } from "@app/layout/header";
import { RouteObject, useFetcher, useLoaderData, useNavigate } from "react-router-dom";
import { getAlbumById, getSongsInAlbum, takeDownAlbum } from "./rest.js";
import { client, musicPlayer } from "@app/feature";
import { AlbumQueryResult, SongQueryResult } from "./types.js";
import { Duration, Moment } from "@app/component/value";
import styles from "./styles.module.css";
import classNames from "classnames/bind";
import { Cell, ColumnHeader, Row, Table } from "@app/component/table";
import { useAppDispatch, useAppSelector } from "@app/redux";
import { handleRequest } from "@app/utils/handleRequest";

const cx = classNames.bind(styles);

export const albumRoutes: RouteObject[] = [
    {
        path: "/manage/albums/:id",
        loader: async ({ params: { id } }) => [await getAlbumById(+id!), await getSongsInAlbum(+id!)],
        children: [
            {
                path: "takedown",
                action: handleRequest({
                    POST: async ({ params: { id } }) => {
                        await takeDownAlbum(+id!);
                        return null;
                    }
                })
            }
        ],
        Component: () => {
            const navigate = useNavigate();
            const dispatch = useAppDispatch();
            const fetcher = useFetcher();
            const playing = useAppSelector(musicPlayer.redux.slice.selectors.playing);
            const currentSong = useAppSelector(musicPlayer.redux.slice.selectors.song);
            const [data, songs] = useLoaderData() as [client.Id<AlbumQueryResult>, readonly client.Id<SongQueryResult>[]];

            return <HeaderLayout
                start={<>
                    <MultipartButton icon="arrow_back" label="Back" onClick={() => navigate(-1)} />
                    <span>{data.title}</span>
                </>}
                end={<>
                    <MultipartButton icon="flag" label="Take down album" onClick={() => {
                        fetcher.submit({}, { action: "takedown", method: "POST" });
                        navigate(-1);
                    }} />
                </>}>
                <div className={cx("album-header")}>
                    <div className={cx("background")}>
                        <img src={data.coverImage} alt={data.title} />
                    </div>
                    <div className={cx("content")}>
                        <h1>{data.title}</h1>
                        {data.releaseDate != null
                            ? <h2>{data.artistName} {"\u2022"} Released <Moment utc={Date.parse(data.releaseDate)} /></h2>
                            : <h2>{data.artistName}</h2>}
                    </div>
                </div>

                <Table
                    fullWidth
                    columnHeaders={<>
                        <ColumnHeader label="#" />
                        <ColumnHeader label="Track title" span={2} />
                        <ColumnHeader label="Artist" />
                        <ColumnHeader label="Album" />
                        <ColumnHeader label="Duration" />
                        <ColumnHeader label="Views" />
                    </>}
                    columnSpec={<>
                        <col width={80} style={{ minWidth: 80 }} />
                        <col style={{ minWidth: 200 }} />
                        <col width={28} style={{ minWidth: 28 }} />
                        <col width={150} style={{ minWidth: 150 }} />
                        <col width={150} style={{ minWidth: 150 }} />
                        <col width={120} style={{ minWidth: 120 }} />
                        <col width={120} style={{ minWidth: 120 }} />
                    </>}>
                    {songs.map(song => <Row key={song.id}>
                        <Cell center><span>{song.id}</span></Cell>
                        <Cell><span>{song.title}</span></Cell>
                        <Cell>
                            <IconButton onClick={() => {
                                if (song.songUrl == currentSong?.url) {
                                    dispatch(musicPlayer.redux.slice.actions.setPlay(!playing));
                                } else {
                                    dispatch(musicPlayer.redux.slice.actions.setSong({
                                        url: song.songUrl,
                                        title: song.title,
                                        album: song.albumTitle,
                                        artist: song.artistName,
                                        coverArt: song.songImgUrl
                                    }));
                                    dispatch(musicPlayer.redux.slice.actions.setPlay(true));
                                }
                            }}>{song.songUrl == currentSong?.url && playing ? "pause" : "play_arrow"}</IconButton>
                        </Cell>
                        <Cell><span>{song.artistName}</span></Cell>
                        <Cell><span>{song.albumTitle}</span></Cell>
                        <Cell><span><Duration value={song.duration * 1000} /></span></Cell>
                        <Cell><span>{song.views}</span></Cell>
                    </Row>)}
                </Table>
            </HeaderLayout>;
        }
    }
];