import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";
import type {
  Activity,
  ActivityModule,
  Album,
  Application,
  Banner,
  BaseEntity,
  Commission,
  DocumentItem,
  EventItem,
  FaqItem,
  MediaItem,
  Member,
  NewsArticle,
  Newsletter,
  Partner,
  Role,
  SitePage,
  SiteSettings,
  SocialPost,
  User,
} from "@/types";
import {
  seedActivities,
  seedAlbums,
  seedApplications,
  seedBanners,
  seedCommissions,
  seedDocuments,
  seedEvents,
  seedFaqs,
  seedMedia,
  seedMembers,
  seedNews,
  seedNewsletters,
  seedPages,
  seedPartners,
  seedRoles,
  seedSettings,
  seedSocialPosts,
  seedUsers,
} from "@/data/seed";
import {
  clearDemoData,
  makeId,
  readStorage,
  STORAGE_KEYS,
  writeStorage,
} from "@/services/storage";
import { useAuth } from "./AuthContext";

export interface CollectionApi<T extends BaseEntity> {
  items: T[];
  create: (input: Omit<T, "id">) => T;
  update: (id: string, patch: Partial<Omit<T, "id">>) => void;
  remove: (id: string) => void;
  replace: (items: T[]) => void;
  reset: () => void;
}

function useStoredState<T>(
  key: string,
  initial: T,
): [T, Dispatch<SetStateAction<T>>] {
  const [value, setValue] = useState<T>(() => readStorage(key, initial));
  useEffect(() => {
    writeStorage(key, value);
  }, [key, value]);
  return [value, setValue];
}

function useCollection<T extends BaseEntity>(
  key: string,
  initial: T[],
  idPrefix: string,
): CollectionApi<T> {
  const [items, setItems] = useStoredState<T[]>(key, initial);

  const create = useCallback(
    (input: Omit<T, "id">): T => {
      const entity = { ...input, id: makeId(idPrefix) } as T;
      setItems((current) => [entity, ...current]);
      return entity;
    },
    [idPrefix, setItems],
  );

  const update = useCallback(
    (id: string, patch: Partial<Omit<T, "id">>) => {
      setItems((current) =>
        current.map((item) => (item.id === id ? ({ ...item, ...patch } as T) : item)),
      );
    },
    [setItems],
  );

  const remove = useCallback(
    (id: string) => {
      setItems((current) => current.filter((item) => item.id !== id));
    },
    [setItems],
  );

  const replace = useCallback(
    (next: T[]) => {
      setItems(next);
    },
    [setItems],
  );

  const reset = useCallback(() => {
    setItems(initial);
  }, [initial, setItems]);

  return useMemo(
    () => ({ items, create, update, remove, replace, reset }),
    [items, create, update, remove, replace, reset],
  );
}

interface DataContextValue {
  members: CollectionApi<Member>;
  news: CollectionApi<NewsArticle>;
  events: CollectionApi<EventItem>;
  applications: CollectionApi<Application>;
  partners: CollectionApi<Partner>;
  media: CollectionApi<MediaItem>;
  albums: CollectionApi<Album>;
  pages: CollectionApi<SitePage>;
  newsletters: CollectionApi<Newsletter>;
  socialPosts: CollectionApi<SocialPost>;
  banners: CollectionApi<Banner>;
  users: CollectionApi<User>;
  roles: CollectionApi<Role>;
  activities: CollectionApi<Activity>;
  faqs: CollectionApi<FaqItem>;
  documents: CollectionApi<DocumentItem>;
  commissions: CollectionApi<Commission>;
  settings: SiteSettings;
  updateSettings: (patch: Partial<SiteSettings>) => void;
  logActivity: (
    action: string,
    module: ActivityModule,
    result?: "success" | "failure",
    details?: string,
  ) => void;
  resetDemoData: () => void;
}

const DataContext = createContext<DataContextValue | null>(null);

export function DataProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const members = useCollection<Member>(STORAGE_KEYS.members, seedMembers, "mem");
  useEffect(() => {
    members.replace(
      seedMembers.slice(0, 6).map((seedMember) => {
        const existing = members.items.find((member) => member.id === seedMember.id);
        return existing
          ? { ...existing, publicProfile: true }
          : { ...seedMember, publicProfile: true };
      }),
    );
  }, []);
  const news = useCollection<NewsArticle>(STORAGE_KEYS.news, seedNews, "news");
  useEffect(() => {
    const coverById: Record<string, string> = {
      "news-001": "/images/site/news-reflexion-congres.png",
      "news-002": "/images/site/news-lecture-amforht.png",
      "news-003": "/images/site/news-signature-abidjan.png",
      "news-004": "/images/site/news-reunion-tourisme.png",
    };
    news.replace(
      news.items.map((item) =>
        coverById[item.id] ? { ...item, cover: coverById[item.id] } : item,
      ),
    );
  }, []);
  const events = useCollection<EventItem>(STORAGE_KEYS.events, seedEvents, "evt");
  useEffect(() => {
    const demoEvents = seedEvents.filter((event) => event.status === "upcoming");
    const existingIds = new Set(events.items.map((event) => event.id));
    const missingEvents = demoEvents.filter((event) => !existingIds.has(event.id));
    if (missingEvents.length > 0) {
      events.replace([...missingEvents, ...events.items]);
    }
  }, []);
  const applications = useCollection<Application>(
    STORAGE_KEYS.applications,
    seedApplications,
    "app",
  );
  const partners = useCollection<Partner>(STORAGE_KEYS.partners, seedPartners, "part");
  const media = useCollection<MediaItem>(STORAGE_KEYS.media, seedMedia, "med");
  const albums = useCollection<Album>(STORAGE_KEYS.albums, seedAlbums, "alb");
  const pages = useCollection<SitePage>(STORAGE_KEYS.pages, seedPages, "page");
  const newsletters = useCollection<Newsletter>(
    STORAGE_KEYS.newsletters,
    seedNewsletters,
    "nl",
  );
  useEffect(() => {
    const channelById = new Map(seedNewsletters.map((item) => [item.id, item.channels]));
    newsletters.replace(
      newsletters.items.map((item) =>
        !item.channels?.length && channelById.get(item.id)
          ? { ...item, channels: channelById.get(item.id) }
          : item,
      ),
    );
  }, []);
  const socialPosts = useCollection<SocialPost>(
    STORAGE_KEYS.socialPosts,
    seedSocialPosts,
    "post",
  );
  const banners = useCollection<Banner>(STORAGE_KEYS.banners, seedBanners, "ban");
  const users = useCollection<User>(STORAGE_KEYS.users, seedUsers, "usr");
  const roles = useCollection<Role>(STORAGE_KEYS.roles, seedRoles, "role");
  const activities = useCollection<Activity>(
    STORAGE_KEYS.activities,
    seedActivities,
    "act",
  );
  const faqs = useCollection<FaqItem>(STORAGE_KEYS.faqs, seedFaqs, "faq");
  const documents = useCollection<DocumentItem>(
    STORAGE_KEYS.documents,
    seedDocuments,
    "doc",
  );
  const commissions = useCollection<Commission>(
    STORAGE_KEYS.commissions,
    seedCommissions,
    "com",
  );
  const [settings, setSettings] = useStoredState<SiteSettings>(
    STORAGE_KEYS.settings,
    seedSettings,
  );

  const updateSettings = useCallback(
    (patch: Partial<SiteSettings>) => {
      setSettings((current) => ({ ...current, ...patch }));
    },
    [setSettings],
  );

  const logActivity = useCallback(
    (
      action: string,
      module: ActivityModule,
      result: "success" | "failure" = "success",
      details?: string,
    ) => {
      const actor = user ? `${user.firstName} ${user.lastName}` : "Système";
      activities.create({
        user: actor,
        action,
        module,
        result,
        details,
        date: new Date().toISOString(),
      });
    },
    [activities, user],
  );

  const resetDemoData = useCallback(() => {
    const session = readStorage(STORAGE_KEYS.session, null);
    clearDemoData();
    if (session) writeStorage(STORAGE_KEYS.session, session);
    window.location.assign("/");
  }, []);

  const value = useMemo<DataContextValue>(
    () => ({
      members,
      news,
      events,
      applications,
      partners,
      media,
      albums,
      pages,
      newsletters,
      socialPosts,
      banners,
      users,
      roles,
      activities,
      faqs,
      documents,
      commissions,
      settings,
      updateSettings,
      logActivity,
      resetDemoData,
    }),
    [
      members,
      news,
      events,
      applications,
      partners,
      media,
      albums,
      pages,
      newsletters,
      socialPosts,
      banners,
      users,
      roles,
      activities,
      faqs,
      documents,
      commissions,
      settings,
      updateSettings,
      logActivity,
      resetDemoData,
    ],
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useApp(): DataContextValue {
  const context = useContext(DataContext);
  if (!context) throw new Error("useApp doit être utilisé dans DataProvider.");
  return context;
}
