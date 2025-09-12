import "./MusicPlayer.css";
import { useEffect, useRef, useState } from "react";
import { Duration } from "../misc/Duration.js";
import { useAppDispatch, useAppSelector } from "../../redux/store.js";
import { playerSlice } from "../../redux/player.js";
import { useAnimationLoop } from "../../hooks/useAnimationLoop.js";

export function MusicPlayer() {
  const dispatch = useAppDispatch();
  const playing = useAppSelector(playerSlice.selectors.playing);
  const currentSong = useAppSelector(playerSlice.selectors.current);

  const [duration, setDuration] = useState(0);
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const title = currentSong?.title ?? "No song selected";
  const artist = currentSong ? "Artist" : null;
  const album = currentSong ? "Album" : null;

  useEffect(() => {
    if (playing) audioRef.current?.play();
    else audioRef.current?.pause();
  }, [audioRef, playing]);

  useAnimationLoop(() => { setProgress(audioRef.current?.currentTime ?? 0) }, { enabled: playing });

  return <>
    <audio
      ref={audioRef}
      src={currentSong?.fileUrl}
      onLoadStart={() => {
        setReady(false);
        setProgress(0);
        setDuration(0);
      }}
      onLoadedData={() => {
        setReady(true);
        setProgress(audioRef.current?.currentTime ?? 0);
        setDuration(audioRef.current?.duration ?? 0.1);
      }}
      onPlay={() => dispatch(playerSlice.actions.setPlaying(true))}
      onPause={() => dispatch(playerSlice.actions.setPlaying(false))} />
    <div className="music-player">
      <div className="now-playing">
        <img className="cover-art" />
        <div className="metadata">
          <span className="title">{title}</span>
          {artist != null && artist.length > 0 ? <span className="artist">{artist}</span> : null}
          {album != null && album.length > 0 ? <span className="album">{album}</span> : null}
        </div>
      </div>
      <div className="media-control">
        <input
          type="range"
          name="Seekbar"
          style={{ ["--value" as any]: progress / duration }}
          min={0} max={duration} value={progress}
          onInput={e => {
            const audio = audioRef.current;
            if (audio != null) audio.currentTime = e.currentTarget.valueAsNumber;
            setProgress(e.currentTarget.valueAsNumber);
          }}
          className="seekbar"
          disabled={!ready} />
        <div className="button-group">
          <span className="left"><Duration value={progress * 1000} /></span>
          <button type="button" className="icon" disabled={!ready}>skip_previous</button>
          <button type="button" className="icon" disabled={!ready} onClick={() => dispatch(playerSlice.actions.setPlaying(!playing))}>{playing ? "pause" : "play_arrow"}</button>
          <button type="button" className="icon" disabled={!ready}>skip_next</button>
          <span className="right"><Duration value={duration * 1000} /></span>
        </div>
      </div>
      <div className="actions">
        <button type="button" className="multipart">
          <span className="icon">open_in_new</span>
          <span className="label">Public page</span>
        </button>
        <button type="button" className="icon">close</button>
      </div>
    </div>
  </>;
}