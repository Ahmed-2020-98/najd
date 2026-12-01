/** Renders both designs; globals.css shows the one matching <html data-theme>. */
export function Themed({ dark, light }: { dark: React.ReactNode; light: React.ReactNode }) {
  return (
    <>
      <div className="theme-dark">{dark}</div>
      <div className="theme-light">{light}</div>
    </>
  );
}
