const tracks = {
  "nextjs-router": ["M-10 112H110Q121 112 131 102L203 30Q213 20 224 20H371", "M-10 46H110Q121 46 131 56L179 104Q189 114 200 114H371", "M242 -10V155"],
  "react-basics": ["M-20 99H102A55 55 0 1 0 157 44H-20", "M390 44H261A55 55 0 1 0 206 99H390", "M-20 73H390"],
  "typescript-base": ["M-10 105H106Q120 105 120 91V-10M120 105H370","M-10 70H187Q201 70 201 56V-10M201 70H370", "M-10 35H70Q84 35 84 49V154M84 35H370"],
};

export default function TrackArt({ id }: { id: string }) {
  const paths = tracks[id as keyof typeof tracks];
  if (!paths) return null;
  return (
    <svg viewBox="0 0 360 144" className="track-art" aria-hidden="true" fill="none" strokeWidth="10" preserveAspectRatio="xMidYMid slice">
      {paths.map((d, i) => <path key={d} d={d} stroke={["#ffcc50", "#fe795f", "#61ddc2"][i]} />)}
      <g fill="#fff" strokeWidth="5" stroke="#072f32">
        {id === "nextjs-router" && <><circle cx="154" cy="79" r="11"/><circle cx="242" cy="20" r="10"/><circle cx="242" cy="114" r="10"/></>}
        {id === "react-basics" && <><circle cx="68" cy="73" r="10"/><circle cx="295" cy="73" r="10"/></>}
        {id === "typescript-base" && <><circle cx="84" cy="70" r="10"/><circle cx="120" cy="70" r="10"/><circle cx="201" cy="35" r="10"/></>}
      </g>
    </svg>
  );
}
