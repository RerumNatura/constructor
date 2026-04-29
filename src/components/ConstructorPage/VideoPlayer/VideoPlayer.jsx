import "./VideoPlayer.css";

import retr from "./video-big.mp4"

export default function VidePlayer () {

    return (
      <div className="video-player__box">
        <div className="how-working__header">
          <h2 className="how-working__header-text">Видео-презентация</h2>
        </div>

        <div className="vide-player">
            <video src={retr} controls width="100%" height="100%">
            </video>
        </div>
      </div>
    );
}