import { RouteObject, useFetcher, useLoaderData } from "react-router-dom";
import { getSongs, takeDownSong } from "./rest.js";
import { queryDataFromSearchParams } from "@app/utils/query";
import { SongQueryResult } from "./types.js";
import { client, musicPlayer } from "@app/feature";
import { HeaderLayout } from "@app/layout/header";
import { ClearQueryButton, PageSwitcher, Searchbox, SortableColumnHeader } from "@app/component/query";
import { Cell, Row, Table } from "@app/component/table";
import classNames from "classnames/bind";
import styles from "./styles.module.css";
import { useEffect, useState } from "react";
import { toggleElement } from "@app/utils/arrays";
import { IconButton, MultipartButton } from "@app/component/button";
import { handleRequest } from "@app/utils/handleRequest";
import { useAppDispatch, useAppSelector } from "@app/redux";
import { Duration } from "@app/component/value";

const cx = classNames.bind(styles);

export const songsRoute: RouteObject[] = [
    {
        path: "/manage/songs",
        loader: ({ request }) => getSongs(queryDataFromSearchParams(new URL(request.url).searchParams)),
        children: [
            {
                path: "bulk/take-down",
                action: handleRequest({
                    POST: async ({ request }) => {
                        const { ids } = await request.json() as { ids: readonly number[] };
                        await Promise.all(ids.map(id => takeDownSong(id)));
                        return null;
                    }
                })
            }
        ],
        Component: () => {
            const fetcher = useFetcher();
            const data = useLoaderData() as client.Paged<client.Id<SongQueryResult>>;
            const [selected, setSelected] = useState<readonly number[]>([]);
            const [loading, setLoading] = useState(false);
            const dispatch = useAppDispatch();
            const playing = useAppSelector(musicPlayer.redux.slice.selectors.playing);
            const currentSong = useAppSelector(musicPlayer.redux.slice.selectors.song);

            useEffect(() => {
                setSelected([]);
                setLoading(false);
            }, [data]);

            return <HeaderLayout
                start={selected.length == 0
                    ? <>
                        <Searchbox />
                        <PageSwitcher />
                        <ClearQueryButton />
                    </>
                    : <>
                        <MultipartButton icon="clear" label="Clear" disabled={loading} onClick={() => setSelected([])} />
                        <span>{selected.length} songs selected</span>
                    </>
                }
                end={selected.length == 0
                    ? <></>
                    : <>
                        <MultipartButton
                            icon="flag"
                            label="Issue take down"
                            disabled={loading}
                            onClick={() => fetcher.submit({ ids: selected }, { action: "bulk/take-down", method: "POST", encType: "application/json" })} />
                    </>
                }>
                <Table
                    fullWidth
                    columnHeaders={<>
                        <SortableColumnHeader name="id" span={2}>#</SortableColumnHeader>
                        <SortableColumnHeader name="title" span={2}>Track title</SortableColumnHeader>
                        <SortableColumnHeader name="artist">Artist</SortableColumnHeader>
                        <SortableColumnHeader name="albumTitle">Album</SortableColumnHeader>
                        <SortableColumnHeader name="duration">Duration</SortableColumnHeader>
                        <SortableColumnHeader name="views">Views</SortableColumnHeader>
                    </>}
                    columnSpec={<>
                        <col width={80} style={{ minWidth: 80 }} />
                        <col width={32} style={{ minWidth: 32 }} />
                        <col style={{ minWidth: 200 }} />
                        <col width={28} style={{ minWidth: 28 }} />
                        <col width={150} style={{ minWidth: 150 }} />
                        <col width={150} style={{ minWidth: 150 }} />
                        <col width={120} style={{ minWidth: 120 }} />
                        <col width={120} style={{ minWidth: 120 }} />
                    </>}>
                    {data.content.map(song => <Row key={song.id}>
                        <Cell center><span>{song.id}</span></Cell>
                        <Cell>
                            <div className={cx("album-or-song-image")}>
                                <img src={song.album.coverImage} alt={song.title} />
                                <input type="checkbox" checked={selected.includes(song.id)} onChange={() => setSelected(toggleElement(song.id, selected))} />
                            </div>
                        </Cell>
                        <Cell><span>{song.title}</span></Cell>
                        <Cell>
                            <IconButton onClick={() => {
                                if (song.songUrl == currentSong?.url) {
                                    dispatch(musicPlayer.redux.slice.actions.setPlay(!playing));
                                } else {
                                    dispatch(musicPlayer.redux.slice.actions.setSong({
                                        url: song.songUrl,
                                        title: song.title,
                                        album: song.album.title,
                                        artist: `${song.artist.firstName} ${song.artist.lastName}`,
                                        coverArt: song.album.coverImage
                                    }));
                                    dispatch(musicPlayer.redux.slice.actions.setPlay(true));
                                }
                            }}>{song.songUrl == currentSong?.url && playing ? "pause" : "play_arrow"}</IconButton>
                        </Cell>
                        <Cell><span>{song.artist.firstName} {song.artist.lastName}</span></Cell>
                        <Cell><span>{song.album.title}</span></Cell>
                        <Cell><span><Duration value={song.duration * 1000} /></span></Cell>
                        <Cell><span>{song.views}</span></Cell>
                    </Row>)}
                </Table>
            </HeaderLayout>;
        }
    }
];