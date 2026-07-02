"use client"

const BACKGROUND_IMAGE = "/image1_name_large.png"

export function BackgroundSlideshow() {
  return (
    <img
      src={BACKGROUND_IMAGE}
      alt="Happy couple at home"
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
        objectPosition: "center top",
        display: "block",
      }}
    />
  )
}

