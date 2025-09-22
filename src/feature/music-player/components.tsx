import React, { useEffect, useRef, useState } from "react";
import { useAnimationLoop } from "@app/hook/useAnimationLoop.js";
import { useFulfill } from "@app/hook/useFulfill.js";
import classNames from "classnames/bind";
import styles from "./styles.module.css";
import { IconButton } from "@app/component/button";
import { Duration } from "@app/component/value";
import { useAppDispatch, useAppSelector } from "@app/redux";
import { slice } from "./redux.js";

const cx = classNames.bind(styles);

export function MusicPlayer({ songUrl, playing, coverImage, title, artist, album, setPlaying }: {
    songUrl: string | null,
    playing: boolean,
    coverImage?: React.ReactNode,
    title?: React.ReactNode,
    artist?: React.ReactNode,
    album?: React.ReactNode,
    setPlaying: (playing: boolean) => unknown
}) {
    const audioRef = useRef<HTMLAudioElement>(null);
    const [progress, setProgress] = useState(0);
    const [duration, setDuration] = useState(0);
    const [playDone, fulfillPlay] = useFulfill();

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio || !playDone) return;
        if (playing) fulfillPlay(audio.play());
        else audio.pause();
    }, [audioRef, playing, playDone]);

    useAnimationLoop(() => {
        const audio = audioRef.current;
        if (!audio) return;
        setProgress(audio.currentTime);
    }, { enabled: playing });

    return <>
        <audio
            ref={audioRef}
            src={songUrl ?? undefined}
            onLoadStart={() => { setProgress(0); setDuration(0); }}
            onLoadedData={e => setDuration(e.currentTarget.duration)}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onSeeked={e => setProgress(e.currentTarget.currentTime)}
            hidden />
        <div className={cx("music-player")}>
            <div className={cx("metadata")}>
                <div className={cx("cover-image")}>{coverImage}</div>
                <div className={cx("text")}>
                    {title != null ? <span className={cx("title")}>{title}</span> : null}
                    {artist != null ? <span className={cx("aritst")}>{artist}</span> : null}
                    {album != null ? <span className={cx("album")}>{album}</span> : null}
                </div>
            </div>
            <div className={cx("controls")}>
                <input
                    type="range"
                    disabled={songUrl == null}
                    min={0}
                    max={duration}
                    value={progress}
                    className={cx("seekbar")}
                    style={{ "--value": progress / duration } as React.CSSProperties}
                    onInput={e => {
                        const audio = audioRef.current;
                        if (!audio || songUrl == null) return;
                        audio.currentTime = e.currentTarget.valueAsNumber;
                    }} />
                <div className={cx("actions")}>
                    <span className={cx("left")}>
                        <Duration value={progress * 1000} />
                    </span>
                    <IconButton
                        disabled={songUrl == null}
                        onClick={() => setPlaying(!playing)}
                        children={playing ? "pause" : "play_arrow"} />
                    <span className={cx("right")}>
                        <Duration value={duration * 1000} />
                    </span>
                </div>
            </div>
        </div>
    </>;
}

/**
 * Music player that uses global state. There can be at most 1 `GlobalMusicPlayer`, or the audio will desync.
 */
export function GlobalMusicPlayer() {
    const dispatch = useAppDispatch();
    const playing = useAppSelector(slice.selectors.playing);
    const song = useAppSelector(slice.selectors.song);

    return <MusicPlayer
        playing={playing}
        setPlaying={playing => dispatch(slice.actions.setPlay(playing))}
        songUrl={song?.url ?? null}
        title={song?.title ?? "No song opened"}
        album={song?.album}
        artist={song?.artist}
        coverImage={song?.coverArt != null ? <img src={song.coverArt} /> : null} />
}
