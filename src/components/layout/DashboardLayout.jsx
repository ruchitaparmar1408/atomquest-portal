import { Sidebar, Navbar, DevModeBanner } from '../common';

export default function DashboardLayout({ title, links, children }) {
  return (
    <div className="dashboard">
      <Sidebar links={links} />
      <div className="dashboard__main">
        <DevModeBanner />
        <Navbar title={title} />
        <main className="dashboard__content">{children}</main>
      </div>
    </div>
  );
}
