import React from "react";

const Spotify = () => {
  return (
    <iframe
      data-testid="embed-iframe"
      src=" https://open.spotify.com/embed/track/42VsgItocQwOQC3XWZ8JNA?utm_source=generator "
      frameBorder="0"
      allowfullscreen=""
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      loading="lazy"
      className="max-w-96 h-40 "
    ></iframe>
  );
};

export default Spotify;
