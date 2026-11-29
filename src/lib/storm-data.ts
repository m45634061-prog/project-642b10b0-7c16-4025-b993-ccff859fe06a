import {
  Compass,
  FlaskConical,
  Target,
  Shield,
  Home,
  GraduationCap,
  Users,
  MessageSquare,
  LayoutDashboard,
  User,
  Settings,
  type LucideIcon,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export interface UniverseSector {
  id: string;
  route:
    | "/space-exploration"
    | "/virtual-lab"
    | "/science-missions"
    | "/galactic-alliance"
    | "/space-home"
    | "/lectures";
  code: string;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  icon: LucideIcon;
}

export const UNIVERSE_SECTORS: UniverseSector[] = [
  {
    id: "space-exploration",
    route: "/space-exploration",
    code: "SECTOR-01",
    titleAr: "استكشاف الفضاء",
    titleEn: "STORM SPACE EXPLORATION",
    descAr: "رحلات استكشافية عبر الأنظمة النجمية والظواهر الكونية ببيانات علمية دقيقة.",
    descEn: "Voyages across star systems and cosmic phenomena backed by scientific telemetry.",
    icon: Compass,
  },
  {
    id: "virtual-lab",
    route: "/virtual-lab",
    code: "SECTOR-02",
    titleAr: "المختبر الافتراضي",
    titleEn: "STORM VIRTUAL LAB",
    descAr: "مساحة تجارب فيزيائية وكيميائية رقمية لاختبار الفرضيات ومحاكاة النتائج.",
    descEn: "Digital physics and chemistry workspace to test hypotheses and simulate outcomes.",
    icon: FlaskConical,
  },
  {
    id: "science-missions",
    route: "/science-missions",
    code: "SECTOR-03",
    titleAr: "المهام العلمية",
    titleEn: "STORM SCIENCE MISSIONS",
    descAr: "تحديات بحثية متدرجة تمنحك نقاط Storm Tokens وتوثّق إنجازاتك العلمية.",
    descEn: "Structured research challenges that reward Storm Tokens and verify milestones.",
    icon: Target,
  },
  {
    id: "galactic-alliance",
    route: "/galactic-alliance",
    code: "SECTOR-04",
    titleAr: "التحالف المجري",
    titleEn: "STORM GALACTIC ALLIANCE",
    descAr: "تشكيل فرق وتحالفات علمية مشتركة للتعاون في المشاريع والبعثات الكبرى.",
    descEn: "Form scientific alliances and squads to collaborate on large-scale expeditions.",
    icon: Shield,
  },
  {
    id: "space-home",
    route: "/space-home",
    code: "SECTOR-05",
    titleAr: "المنزل الفضائي",
    titleEn: "STORM SPACE HOME",
    descAr: "مقرك المداري الشخصي لعرض إنجازاتك، أوسمتك، ومقتنياتك العلمية.",
    descEn: "Your personal orbital habitat to showcase achievements, badges, and artifacts.",
    icon: Home,
  },
  {
    id: "lectures",
    route: "/lectures",
    code: "SECTOR-06",
    titleAr: "المحاضرات",
    titleEn: "STORM LECTURES",
    descAr: "جلسات معرفية ومحاضرات علمية تفاعلية في الفيزياء والفلك والتقنية المتقدمة.",
    descEn: "Interactive scientific lectures in astrophysics, engineering, and frontier tech.",
    icon: GraduationCap,
  },
];

export interface NavDestination {
  to:
    | "/dashboard"
    | "/community"
    | "/messages"
    | "/lectures"
    | "/science-missions"
    | "/virtual-lab"
    | "/space-exploration"
    | "/galactic-alliance"
    | "/space-home"
    | "/profile"
    | "/settings";
  labelAr: string;
  labelEn: string;
  icon: LucideIcon;
}

export const MAIN_NAV_ITEMS: NavDestination[] = [
  { to: "/dashboard", labelAr: "الرئيسية", labelEn: "Home", icon: LayoutDashboard },
  { to: "/community", labelAr: "المجتمع", labelEn: "Community", icon: Users },
  { to: "/messages", labelAr: "الرسائل", labelEn: "Messages", icon: MessageSquare },
  { to: "/lectures", labelAr: "المحاضرات", labelEn: "Lectures", icon: GraduationCap },
  { to: "/science-missions", labelAr: "المهام العلمية", labelEn: "Science Missions", icon: Target },
  { to: "/virtual-lab", labelAr: "المختبر الافتراضي", labelEn: "Virtual Lab", icon: FlaskConical },
  { to: "/space-exploration", labelAr: "استكشاف الفضاء", labelEn: "Space Exploration", icon: Compass },
  { to: "/galactic-alliance", labelAr: "التحالف المجري", labelEn: "Galactic Alliance", icon: Shield },
  { to: "/space-home", labelAr: "المنزل الفضائي", labelEn: "Space Home", icon: Home },
  { to: "/profile", labelAr: "الملف الشخصي", labelEn: "Profile", icon: User },
  { to: "/settings", labelAr: "الإعدادات", labelEn: "Settings", icon: Settings },
];

export async function fetchMyProfile() {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();
  if (authError || !user) throw new Error("Not authenticated");

  const { data, error } = await supabase
    .from("profiles")
    .select("id, username, display_name, avatar_url, bio, st_balance, created_at")
    .eq("id", user.id)
    .single();

  if (error) throw error;

  let signedAvatarUrl: string | null = null;
  if (data.avatar_url) {
    const { data: signed } = await supabase.storage
      .from("avatars")
      .createSignedUrl(data.avatar_url, 3600);
    signedAvatarUrl = signed?.signedUrl ?? null;
  }

  return { ...data, signedAvatarUrl };
}

export async function fetchMyNotifications() {
  const { data, error } = await supabase
    .from("notifications")
    .select("id, title_ar, title_en, body_ar, body_en, is_read, created_at")
    .order("created_at", { ascending: false })
    .limit(20);
  if (error) throw error;
  return data;
}

export async function fetchMyFriendships() {
  const { data, error } = await supabase
    .from("friendships")
    .select("id, requester_id, addressee_id, status, created_at")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data;
}