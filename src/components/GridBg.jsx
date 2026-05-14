export default function GridBg() {
  return (
    <div className="fixed inset-0 -z-10 opacity-[0.03]"
      style={{
        backgroundImage: `
          linear-gradient(rgba(0,255,255,1) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,255,255,1) 1px, transparent 1px)
        `,
        backgroundSize: "60px 60px"
      }}
    />
  );
}
