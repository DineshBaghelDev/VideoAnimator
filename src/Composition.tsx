import {
  AbsoluteFill,
  CalculateMetadataFunction,
  Composition,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

type Props = {
  title: string;
  subtitle: string;
};

const calculateMetadata: CalculateMetadataFunction<Props> = () => {
  return {};
};

export const MyComposition = () => {
  return (
    <Composition
      id="VideoAnimatorStarter"
      component={MyComponent}
      durationInFrames={360}
      fps={30}
      width={1280}
      height={720}
      defaultProps={{
        title: "Create in motion.",
        subtitle: "A starter timeline for film, animation, graphics, and sound.",
      }}
      calculateMetadata={calculateMetadata}
    />
  );
};

export const MyComponent: React.FC<Props> = ({title, subtitle}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const progress = interpolate(frame, [0, 360], [0, 100], {
    extrapolateRight: "clamp",
  });
  const intro = spring({frame, fps, config: {damping: 200}});
  const titleY = interpolate(intro, [0, 1], [48, 0]);

  return (
    <AbsoluteFill style={{backgroundColor: "#08111f", color: "#f8fafc"}}>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 78% 18%, rgba(45, 212, 191, 0.22), transparent 33%), radial-gradient(circle at 18% 76%, rgba(59, 130, 246, 0.22), transparent 38%)",
        }}
      />
      <Sequence from={0} durationInFrames={360}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "100%",
            padding: "72px 84px 54px",
            fontFamily: "Arial, Helvetica, sans-serif",
          }}
        >
          <div style={{display: "flex", justifyContent: "space-between"}}>
            <div style={{fontSize: 20, letterSpacing: 4, color: "#5eead4"}}>
              VIDEOANIMATOR / 001
            </div>
            <div style={{fontSize: 18, color: "#94a3b8"}}>REMOTION STUDIO</div>
          </div>

          <div style={{transform: `translateY(${titleY}px)`, opacity: intro}}>
            <div style={{fontSize: 88, fontWeight: 800, letterSpacing: -4}}>
              {title}
            </div>
            <div style={{fontSize: 30, marginTop: 20, color: "#cbd5e1"}}>
              {subtitle}
            </div>
          </div>

          <div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: 12,
                marginBottom: 22,
              }}
            >
              {["Scenes", "Motion", "Voice", "Music"].map((label, index) => (
                <div
                  key={label}
                  style={{
                    border: "1px solid rgba(148, 163, 184, 0.25)",
                    borderRadius: 14,
                    padding: "16px 18px",
                    background: "rgba(15, 23, 42, 0.68)",
                  }}
                >
                  <div style={{fontSize: 14, color: "#94a3b8"}}>TRACK 0{index + 1}</div>
                  <div style={{fontSize: 22, marginTop: 8, fontWeight: 700}}>{label}</div>
                </div>
              ))}
            </div>
            <div style={{height: 6, background: "rgba(148,163,184,.2)", borderRadius: 99}}>
              <div style={{width: `${progress}%`, height: "100%", background: "#5eead4", borderRadius: 99}} />
            </div>
          </div>
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};
