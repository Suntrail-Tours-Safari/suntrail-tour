export default function StudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <style>{`html { font-size: 20px !important; }`}</style>
      {children}
    </>
  );
}
