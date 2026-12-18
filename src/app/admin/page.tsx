import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  LockKeyhole,
  LogOut,
  Plus,
  Settings2,
  Inbox,
  Mail,
  Images,
  PanelsTopLeft,
  UserRound,
  BookOpen,
  Folder,
} from "lucide-react";
import { isOwner, ownerConfigured } from "@/lib/owner";
import { getEnquiries } from "@/lib/inbox";
import { ContentEditor } from "./content-editor";
import { Enquiries } from "./enquiries";
import {
  getJournal,
  getPortfolio,
  storageReady,
  StorageUnavailable,
} from "@/lib/portfolio-content";
import { logout } from "./actions";
import { LoginForm } from "./forms";
import "./admin.css";

export const metadata = {
  title: "Portfolio editor",
  robots: { index: false, follow: false },
  alternates: { canonical: null },
};

type Query = {
  tab?: string;
  post?: string;
  write?: string;
  edit?: string;
  new?: string;
  saved?: string;
  error?: string;
};

export default async function Admin(props: { searchParams: Promise<Query> }) {
  try {
    return await renderAdmin(props);
  } catch (error) {
    if (!(error instanceof StorageUnavailable)) throw error;
    return (
      <div className="owner owner-login">
        <section className="owner-auth">
          <h1>Storage is temporarily unavailable</h1>
          <p role="alert">I could not load the latest saved data. Editing is paused until storage reconnects.</p>
          <a className="owner-return" href="/admin">Retry connection</a>
        </section>
      </div>
    );
  }
}

async function renderAdmin({
  searchParams,
}: {
  searchParams: Promise<Query>;
}) {
  const query = await searchParams;
  const signedIn = await isOwner();
  const brand = (
    <Link href="/" className="owner-brand">
      <span className="site-logo" role="img" aria-label="Withshivam home" />
    </Link>
  );
  if (!signedIn) {
    return (
      <div className="owner owner-login">
        <section className="owner-auth">
          {brand}
          <LockKeyhole size={23} aria-hidden />
          <h1>Portfolio owner sign-in</h1>
          {ownerConfigured() ? (
            <LoginForm error={query.error} />
          ) : (
            <p role="status">
              Owner access is disabled. Configure the private key on this server
              to enable sign-in.
            </p>
          )}
          <Link className="owner-return" href="/">
            ← Return to portfolio
          </Link>
        </section>
      </div>
    );
  }

  const { projects, site, aboutPage, contactPage, media, panels } = await getPortfolio("live");
  const project = projects.find((item) => item.slug === query.edit);
  const links = [
    { id: "site", name: "Site settings", icon: Settings2, view: "/" },
    { id: "media", name: "Media & guide", icon: Images, view: "/" },
    { id: "about", name: "About", icon: UserRound, view: "/about" },
    { id: "services", name: "Services", icon: PanelsTopLeft, view: "/services" },
    { id: "contact", name: "Contact", icon: Mail, view: "/contact" },
    { id: "projects", name: "Projects", icon: Folder, view: "/works" },
    { id: "journal", name: "Journal", icon: BookOpen, view: "/blog" },
    { id: "inbox", name: "Enquiries", icon: Inbox, view: "/contact" },
  ];
  const active = links.find(item => item.id === (project || query.new ? "projects" : query.tab)) ?? links[0];
  const tab = active.id;
  const messages = tab === "inbox" ? await getEnquiries() : [];
  const posts = tab === "journal" ? (await getJournal("live")).articles : [];
  const article = posts.find((item) => item.slug === query.post);
  const writing = tab === "journal" && Boolean(query.write || article);
  const saved = query.saved === "1";
  const today = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Kolkata",
  }).format(new Date());
  const view = project ? "/works/" + project.slug : article ? "/blog/" + article.slug : active.view;
  const title = project
    ? "Edit " + project.title
    : query.new
      ? "New project"
      : writing
        ? article
          ? "Edit article"
          : "New article"
        : active.name;
  return (
    <div className="owner owner-workspace">
      <div className="owner-bar">
        {brand}
        <Link href={view} target="_blank" rel="noreferrer">
          {project ? "View project" : article ? "View article" : "View site"}{" "}
          <ArrowUpRight size={16} />
        </Link>
        <form action={logout}>
          <button type="submit">
            <LogOut size={16} />
            Sign out
          </button>
        </form>
      </div>
      <div className="owner-layout">
        <aside className="owner-sidebar">
          <nav aria-label="Portfolio sections" data-lenis-prevent>
            {links.map(({ id, name, icon: Icon }) => (
              <Link
                key={id}
                prefetch={false}
                href={id === "site" ? "/admin" : "/admin?tab=" + id}
                aria-current={tab === id ? "page" : undefined}
              >
                <Icon size={18} aria-hidden />
                {name}
              </Link>
            ))}
          </nav>
          <div className="owner-shortcuts">
            <Link className="owner-add" href="/admin?new=1">
              <Plus size={16} />
              Add project
            </Link>
            <Link className="owner-add" href="/admin?tab=journal&write=1">
              <Plus size={16} />
              Add article
            </Link>
          </div>
        </aside>
        <section className="owner-main">
          {writing && (
            <Link href="/admin?tab=journal" className="owner-back">
              ← All articles
            </Link>
          )}
          {(project || query.new) && (
            <Link href="/admin?tab=projects" className="owner-back">
              ← All projects
            </Link>
          )}
          <h1>{title}</h1>
          {!storageReady() && (
            <p role="alert">
              Connect Upstash Redis in your hosting settings to publish changes.
            </p>
          )}
          {tab === "inbox" ? (
            <Enquiries items={messages} />
          ) : tab === "contact" ? (
            <ContentEditor key="contact" tab="contact" page={contactPage} saved={saved} />
          ) : tab === "media" ? (
            <ContentEditor
              key="media"
              tab="media"
              media={media}
              saved={saved}
            />
          ) : tab === "services" ? (
            <ContentEditor
              key="services"
              tab="services"
              panels={panels}
              saved={saved}
            />
          ) : tab === "about" ? (
            <ContentEditor
              key="about"
              tab="about"
              page={aboutPage}
              saved={saved}
            />
          ) : writing ? (
            <ContentEditor
              key={article ? article.slug + (article.updatedAt || "") : "newarticle"}
              tab="journal"
              article={article}
              saved={saved}
              today={today}
            />
          ) : tab === "journal" ||
            (tab === "projects" && !project && !query.new) ? (
            <div className="owner-records">
              <p>
                {tab === "journal"
                  ? posts.length + " articles"
                  : projects.length + " projects"}{" "}
                · Select one to edit
              </p>
              {(tab === "journal" ? posts : projects).map((item) => (
                <Link
                  key={item.slug}
                  prefetch={false}
                  href={
                    "author" in item
                      ? "/admin?tab=journal&post=" + item.slug
                      : "/admin?edit=" + item.slug
                  }
                >
                  <Image
                    width={96}
                    height={64}
                    alt=""
                    unoptimized
                    src={"author" in item ? item.image : item.cover}
                  />
                  <div>
                    <small>
                      {item.category}
                      {"date" in item ? " · " + item.date : ""}
                    </small>
                    <strong>{item.title}</strong>
                  </div>
                  <ArrowUpRight aria-hidden size={18} />
                </Link>
              ))}
            </div>
          ) : (
            tab === "projects" ? (
              <ContentEditor key={project?.slug || "new"} tab="projects" project={project} saved={saved} />
            ) : (
              <ContentEditor key="site" tab="site" site={site} saved={saved} />
            )
          )}
        </section>
      </div>
    </div>
  );
}
