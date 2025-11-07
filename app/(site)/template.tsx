import Nav from "./nav";

export default function SiteTemplate({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <Nav />
      {children}
    </div>
  );
}
