import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { 
  Bell, 
  Check, 
  Coins, 
  Users, 
  Settings, 
  Sparkles, 
  ShieldAlert, 
  Activity, 
  Terminal, 
  ArrowUp, 
  ArrowDown, 
  ArrowLeft, 
  ArrowRight,
  Maximize2,
  Cpu,
  Layers
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/lib/i18n";
import {
  fetchMyFriendships,
  fetchMyNotifications,
  fetchMyProfile,
  UNIVERSE_SECTORS,
} from "@/lib/storm-data";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({
    meta: [
      { title: "مقر القيادة STORM HQ — STORM WORLD" },
      { name: "description", content: "مقر القيادة والإشراف ثلاثي الأبعاد في كون STORM WORLD." },
      { property: "og:title", content: "مقر القيادة STORM HQ — STORM WORLD" },
      { property: "og:description", content: "مركز القيادة المداري، الرقابة، والإحصائيات والتحكم." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DashboardPage,
});

function DashboardPage() {
  const { lang, t } = useLanguage();
  const queryClient = useQueryClient();
  const [viewMode, setViewMode] = useState<"3d" | "hud">("3d");
  const [activeTerminal, setActiveTerminal] = useState<"users" | "security" | "vault" | null>("security");

  const profileQuery = useQuery({
    queryKey: ["my-profile"],
    queryFn: fetchMyProfile,
  });

  const notificationsQuery = useQuery({
    queryKey: ["my-notifications"],
    queryFn: fetchMyNotifications,
  });

  const friendshipsQuery = useQuery({
    queryKey: ["my-friendships"],
    queryFn: fetchMyFriendships,
  });

  const markReadMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from("notifications")
        .update({ is_read: true })
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-notifications"] });
    },
  });

  const profile = profileQuery.data;
  const notifications = notificationsQuery.data ?? [];
  const unreadCount = notifications.filter((n) => !n.is_read).length;
  const acceptedFriends = (friendshipsQuery.data ?? []).filter((f) => f.status === "accepted");

  return (
    <div className="mx-auto max-w-6xl space-y-6" dir="rtl">
      {/* شريط رأس القيادة ومعلومات الرائد */}
      <section className="storm-panel storm-glow-box rounded-2xl p-5 sm:p-6">
        {profileQuery.isLoading ? (
          <div className="flex items-center gap-4">
            <Skeleton className="h-14 w-14 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-5 w-40" />
              <Skeleton className="h-4 w-28" />
            </div>
          </div>
        ) : profileQuery.isError || !profile ? (
          <p className="text-sm text-destructive">
            {t("تعذر تحميل بيانات الملف الشخصي.", "Could not load your profile.")}
          </p>
        ) : (
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <Avatar className="h-14 w-14 border-2 border-primary/60">
                {profile.signedAvatarUrl && (
                  <AvatarImage src={profile.signedAvatarUrl} alt={profile.username} />
                )}
                <AvatarFallback className="bg-primary/20 font-bold text-primary">
                  {profile.username.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-xs font-mono tracking-wider text-primary">
                    COMMANDER // STORM HQ
                  </p>
                  <Badge variant="outline" className="border-emerald-500/40 bg-emerald-500/10 text-emerald-400 text-[10px] py-0">
                    تصريح كامل
                  </Badge>
                </div>
                <h1 className="mt-0.5 text-xl font-bold text-foreground sm:text-2xl">
                  {profile.display_name || profile.username}
                </h1>
                <p className="font-mono text-xs text-muted-foreground" dir="ltr">
                  @{profile.username}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex items-center gap-2.5 rounded-lg border border-primary/30 bg-primary/10 px-3.5 py-2">
                <Coins className="h-4 w-4 text-primary" />
                <div>
                  <p className="text-[10px] text-muted-foreground">رصيد Storm Tokens</p>
                  <p className="font-mono text-base font-bold text-primary">
                    {profile.st_balance} ST
                  </p>
                </div>
              </div>

              {/* زر التبديل بين العرض ثلاثي الأبعاد والعرض الكلاسيكي */}
              <div className="flex gap-1 bg-muted/40 p-1 rounded-lg border border-border/50">
                <Button
                  size="sm"
                  variant={viewMode === "3d" ? "default" : "ghost"}
                  onClick={() => setViewMode("3d")}
                  className="h-8 text-xs gap-1.5"
                >
                  <Layers className="h-3.5 w-3.5" /> مقر القيادة 3D
                </Button>
                <Button
                  size="sm"
                  variant={viewMode === "hud" ? "default" : "ghost"}
                  onClick={() => setViewMode("hud")}
                  className="h-8 text-xs gap-1.5"
                >
                  <Activity className="h-3.5 w-3.5" /> لوحة البيانات
                </Button>
              </div>

              <Button asChild variant="outline" size="sm" className="h-8 text-xs">
                <Link to="/settings">
                  <Settings className="h-3.5 w-3.5 ml-1" />
                  <span>الإعدادات</span>
                </Link>
              </Button>
            </div>
          </div>
        )}
      </section>

      {/* العرض الأول: مقر القيادة ثلاثي الأبعاد (STORM HQ 3D) */}
      {viewMode === "3d" && (
        <div className="space-y-4">
          <StormHQ3DView 
            activeTerminal={activeTerminal} 
            onSelectTerminal={setActiveTerminal}
            unreadCount={unreadCount}
            friendsCount={acceptedFriends.length}
            stBalance={profile?.st_balance ?? 0}
          />

          {/* تفاصيل المحطة الهولوغرافية المحددة */}
          {activeTerminal === "security" && (
            <div className="p-4 rounded-xl border border-primary/40 bg-card/70 backdrop-blur-md space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-sm flex items-center gap-2 text-primary">
                  <Cpu className="h-4 w-4" /> محطة تشخيص الأنظمة والذكاء الاصطناعي (NOVA Core)
                </h3>
                <Badge className="bg-emerald-500/20 text-emerald-400 text-xs font-mono">
                  جميع الخوادم تعمل بكفاءة 99.98%
                </Badge>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2 text-xs">
                <div className="p-3 rounded-lg bg-muted/30 border border-border/40">
                  <span className="text-muted-foreground block mb-1">حمولة المعالجة المدارية</span>
                  <span className="font-mono text-foreground font-bold text-sm">18.4% (مستقر)</span>
                </div>
                <div className="p-3 rounded-lg bg-muted/30 border border-border/40">
                  <span className="text-muted-foreground block mb-1">جدار الحماية الكوانتمي</span>
                  <span className="font-mono text-emerald-400 font-bold text-sm">مفعّل (0 تهديدات)</span>
                </div>
                <div className="p-3 rounded-lg bg-muted/30 border border-border/40">
                  <span className="text-muted-foreground block mb-1">زمن استجابة الشبكة</span>
                  <span className="font-mono text-primary font-bold text-sm">12ms (فائق السرعة)</span>
                </div>
              </div>
            </div>
          )}

          {activeTerminal === "users" && (
            <div className="p-4 rounded-xl border border-border/60 bg-card/70 backdrop-blur-md space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-sm flex items-center gap-2">
                  <Users className="h-4 w-4 text-primary" /> قائمة الرواد والأصدقاء المعتمدين ({acceptedFriends.length})
                </h3>
                <Button asChild size="sm" variant="outline" className="h-7 text-xs">
                  <Link to="/community">غرفة المجتمع والدردشة</Link>
                </Button>
              </div>
              {acceptedFriends.length === 0 ? (
                <p className="text-xs text-muted-foreground py-2">لا توجد طلبات صداقة نشطة حالياً. يمكنك دعوة رواد من مجتمع STORM.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                  {acceptedFriends.map((f) => (
                    <div key={f.id} className="p-2.5 rounded-lg border border-border/40 bg-muted/20 flex items-center justify-between text-xs">
                      <span className="font-semibold">رائد فضاء</span>
                      <Badge variant="outline" className="text-[10px] text-emerald-400">متصل</Badge>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTerminal === "vault" && (
            <div className="p-4 rounded-xl border border-amber-500/30 bg-card/70 backdrop-blur-md space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-sm flex items-center gap-2 text-amber-400">
                  <Coins className="h-4 w-4" /> الخزينة الرقمية وعملة Storm Tokens
                </h3>
                <span className="font-mono font-bold text-amber-400">{profile?.st_balance ?? 0} ST</span>
              </div>
              <p className="text-xs text-muted-foreground">
                يمكن استخدام الرموز لترقية مقرك المداري، شراء ملابس وخوذات للأفاتار، وفتح تجارب المختبر المتقدمة.
              </p>
            </div>
          )}
        </div>
      )}

      {/* العرض الثاني: لوحة البيانات الكلاسيكية والقطاعات */}
      {viewMode === "hud" && (
        <div className="grid gap-6 lg:grid-cols-2">
          {/* الإشعارات */}
          <section className="storm-panel rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bell className="h-4 w-4 text-primary" />
                <h2 className="font-bold text-sm">برقيات وتنبيهات القيادة</h2>
              </div>
              {unreadCount > 0 && (
                <Badge variant="secondary" className="text-xs font-mono">
                  {unreadCount} غير مقروء
                </Badge>
              )}
            </div>

            {notifications.length === 0 ? (
              <p className="text-xs text-muted-foreground py-4 text-center">لا توجد إشعارات جديدة حالياً.</p>
            ) : (
              <div className="space-y-2 max-h-56 overflow-y-auto">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className={`p-3 rounded-lg border text-xs flex items-start justify-between gap-2 ${
                      n.is_read ? "border-border/40 bg-muted/20" : "border-primary/40 bg-primary/5"
                    }`}
                  >
                    <div>
                      <p className="font-semibold text-foreground">{n.title}</p>
                      <p className="text-muted-foreground mt-0.5">{n.body}</p>
                    </div>
                    {!n.is_read && (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => markReadMutation.mutate(n.id)}
                        className="h-6 px-2 text-[10px]"
                      >
                        <Check className="h-3 w-3" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* قطاعات وبوابات الكون */}
          <section className="storm-panel rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-sm">بوابات قطاعات STORM WORLD</h2>
              <span className="text-xs text-muted-foreground font-mono">7 قطاعات نشطة</span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {UNIVERSE_SECTORS.map((sec) => (
                <Link
                  key={sec.code}
                  to={sec.path}
                  className="p-3 rounded-lg border border-border/60 hover:border-primary/60 bg-card/60 hover:bg-card transition-all block group"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-[10px] text-primary">{sec.code}</span>
                    <Sparkles className="h-3 w-3 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <p className="font-bold text-xs text-foreground group-hover:text-primary transition-colors">
                    {lang === "ar" ? sec.titleAr : sec.titleEn}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

// ==========================================
// مكوّن المشهد ثلاثي الأبعاد لمقر القيادة
// ==========================================
function StormHQ3DView({
  activeTerminal,
  onSelectTerminal,
  unreadCount,
  friendsCount,
  stBalance
}: {
  activeTerminal: "users" | "security" | "vault" | null;
  onSelectTerminal: (t: "users" | "security" | "vault") => void;
  unreadCount: number;
  friendsCount: number;
  stBalance: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeKey, setActiveKey] = useState<string | null>(null);

  const ctrlRef = useRef({
    forward: false,
    backward: false,
    left: false,
    right: false,
  });

  useEffect(() => {
    let isCancelled = false;

    async function initHQ() {
      if (!containerRef.current) return;
      const THREE = await import("three");
      if (isCancelled) return;

      const width = containerRef.current.clientWidth;
      const height = containerRef.current.clientHeight || 520;

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x030611);
      scene.fog = new THREE.FogExp2(0x05091a, 0.02);

      const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
      camera.position.set(0, 4, 9);

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      containerRef.current.innerHTML = "";
      containerRef.current.appendChild(renderer.domElement);

      // Lights
      const ambient = new THREE.AmbientLight(0x334466, 1.2);
      scene.add(ambient);

      const centerLight = new THREE.PointLight(0x00f0ff, 2.5, 25);
      centerLight.position.set(0, 5, 0);
      scene.add(centerLight);

      // Stars outside bridge window
      const starGeo = new THREE.BufferGeometry();
      const sCount = 800;
      const sPos = new Float32Array(sCount * 3);
      for (let i = 0; i < sCount * 3; i += 3) {
        sPos[i] = (Math.random() - 0.5) * 140;
        sPos[i + 1] = (Math.random() - 0.5) * 80;
        sPos[i + 2] = -30 - Math.random() * 50;
      }
      starGeo.setAttribute("position", new THREE.BufferAttribute(sPos, 3));
      const starMat = new THREE.PointsMaterial({ color: 0x88ccff, size: 0.9 });
      const stars = new THREE.Points(starGeo, starMat);
      scene.add(stars);

      // Bridge Floor (Metallic Hexagonal Style)
      const floorGeo = new THREE.CylinderGeometry(14, 14, 0.5, 32);
      const floorMat = new THREE.MeshStandardMaterial({ color: 0x090e1f, roughness: 0.3, metalness: 0.8 });
      const floor = new THREE.Mesh(floorGeo, floorMat);
      floor.position.y = -0.25;
      scene.add(floor);

      // Central Holo-Table
      const tableGeo = new THREE.CylinderGeometry(2, 2.4, 0.8, 24);
      const tableMat = new THREE.MeshStandardMaterial({ color: 0x141e38, metalness: 0.9, roughness: 0.2 });
      const table = new THREE.Mesh(tableGeo, tableMat);
      table.position.set(0, 0.4, 0);
      scene.add(table);

      // Floating Hologram Projection on table
      const holoGlobeGeo = new THREE.SphereGeometry(1, 24, 24);
      const holoGlobeMat = new THREE.MeshBasicMaterial({ color: 0x00ffff, wireframe: true, transparent: true, opacity: 0.6 });
      const holoGlobe = new THREE.Mesh(holoGlobeGeo, holoGlobeMat);
      holoGlobe.position.set(0, 1.8, 0);
      scene.add(holoGlobe);

      // Holographic Screens / Stations around room
      // 1. Security & Diagnostics Terminal (Left)
      const secTerminal = createTerminalMesh(THREE, 0x00f0ff, -4.5, 1.4, -2, Math.PI / 4);
      scene.add(secTerminal);

      // 2. Squad & Friends Terminal (Center Back)
      const userTerminal = createTerminalMesh(THREE, 0x10b981, 0, 1.4, -5.5, 0);
      scene.add(userTerminal);

      // 3. Vault & ST Currency Terminal (Right)
      const vaultTerminal = createTerminalMesh(THREE, 0xf59e0b, 4.5, 1.4, -2, -Math.PI / 4);
      scene.add(vaultTerminal);

      // Commander Avatar
      const avatarGroup = new THREE.Group();
      avatarGroup.position.set(0, 0.7, 4);

      const bodyGeo = new THREE.CylinderGeometry(0.32, 0.28, 1, 16);
      const bodyMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.7, roughness: 0.3 });
      avatarGroup.add(new THREE.Mesh(bodyGeo, bodyMat));

      const headGeo = new THREE.SphereGeometry(0.3, 16, 16);
      const headMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.1 });
      const head = new THREE.Mesh(headGeo, headMat);
      head.position.y = 0.75;
      avatarGroup.add(head);

      const visorGeo = new THREE.BoxGeometry(0.32, 0.14, 0.15);
      const visorMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
      const visor = new THREE.Mesh(visorGeo, visorMat);
      visor.position.set(0, 0.77, -0.25);
      avatarGroup.add(visor);

      scene.add(avatarGroup);

      let animId: number;
      let clock = new THREE.Clock();

      const render = () => {
        animId = requestAnimationFrame(render);
        const delta = clock.getDelta();
        const time = clock.getElapsedTime();

        holoGlobe.rotation.y = time * 0.4;
        holoGlobe.rotation.x = Math.sin(time * 0.3) * 0.2;

        // Avatar WASD Movements
        const speed = 4 * delta;
        const rotSpeed = 2.4 * delta;

        if (ctrlRef.current.left) avatarGroup.rotation.y += rotSpeed;
        if (ctrlRef.current.right) avatarGroup.rotation.y -= rotSpeed;
        if (ctrlRef.current.forward) avatarGroup.translateZ(-speed);
        if (ctrlRef.current.backward) avatarGroup.translateZ(speed);

        // Clamp in room
        const dist = Math.sqrt(avatarGroup.position.x ** 2 + avatarGroup.position.z ** 2);
        if (dist > 11) {
          avatarGroup.position.x = (avatarGroup.position.x / dist) * 11;
          avatarGroup.position.z = (avatarGroup.position.z / dist) * 11;
        }

        // Camera follow
        const targetCamX = avatarGroup.position.x + Math.sin(avatarGroup.rotation.y) * 4;
        const targetCamZ = avatarGroup.position.z + Math.cos(avatarGroup.rotation.y) * 4;
        camera.position.x += (targetCamX - camera.position.x) * 0.1;
        camera.position.z += (targetCamZ - camera.position.z) * 0.1;
        camera.position.y = avatarGroup.position.y + 2.4;
        camera.lookAt(avatarGroup.position.x, avatarGroup.position.y + 0.9, avatarGroup.position.z);

        renderer.render(scene, camera);
      };

      render();
      setIsLoaded(true);

      const onResize = () => {
        if (!containerRef.current) return;
        const w = containerRef.current.clientWidth;
        const h = containerRef.current.clientHeight || 520;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      window.addEventListener("resize", onResize);

      return () => {
        window.removeEventListener("resize", onResize);
        cancelAnimationFrame(animId);
        renderer.dispose();
      };
    }

    initHQ();

    return () => {
      isCancelled = true;
    };
  }, []);

  // Keyboard controls
  useEffect(() => {
    const onDown = (e: KeyboardEvent) => {
      if (["KeyW", "ArrowUp"].includes(e.code)) { ctrlRef.current.forward = true; setActiveKey("W"); }
      if (["KeyS", "ArrowDown"].includes(e.code)) { ctrlRef.current.backward = true; setActiveKey("S"); }
      if (["KeyA", "ArrowLeft"].includes(e.code)) { ctrlRef.current.left = true; setActiveKey("A"); }
      if (["KeyD", "ArrowRight"].includes(e.code)) { ctrlRef.current.right = true; setActiveKey("D"); }
    };
    const onUp = (e: KeyboardEvent) => {
      if (["KeyW", "ArrowUp"].includes(e.code)) ctrlRef.current.forward = false;
      if (["KeyS", "ArrowDown"].includes(e.code)) ctrlRef.current.backward = false;
      if (["KeyA", "ArrowLeft"].includes(e.code)) ctrlRef.current.left = false;
      if (["KeyD", "ArrowRight"].includes(e.code)) ctrlRef.current.right = false;
      setActiveKey(null);
    };

    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);

    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
    };
  }, []);

  return (
    <div className="relative w-full h-[480px] md:h-[540px] rounded-2xl overflow-hidden border border-border/80 shadow-2xl bg-black">
      <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {!isLoaded && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 text-white z-20 space-y-2">
          <Sparkles className="h-7 w-7 text-primary animate-spin" />
          <p className="font-mono text-xs">جاري تشغيل محاكاة جسر القيادة المداري (STORM HQ)...</p>
        </div>
      )}

      {/* أعلى اليسار: محطات التحكم التفاعلية */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2 bg-black/70 backdrop-blur-md p-3 rounded-xl border border-white/10 text-xs">
        <span className="text-[11px] font-mono text-primary flex items-center gap-1.5">
          <Terminal className="h-3.5 w-3.5" /> منصات المراقبة النشطة
        </span>
        <div className="flex flex-wrap gap-1.5">
          <Button
            size="sm"
            variant={activeTerminal === "security" ? "default" : "outline"}
            onClick={() => onSelectTerminal("security")}
            className="h-7 text-xs px-2.5 bg-black/40"
          >
            حالة الأنظمة والذكاء
          </Button>
          <Button
            size="sm"
            variant={activeTerminal === "users" ? "default" : "outline"}
            onClick={() => onSelectTerminal("users")}
            className="h-7 text-xs px-2.5 bg-black/40"
          >
            الرواد ({friendsCount})
          </Button>
          <Button
            size="sm"
            variant={activeTerminal === "vault" ? "default" : "outline"}
            onClick={() => onSelectTerminal("vault")}
            className="h-7 text-xs px-2.5 bg-black/40"
          >
            الخزينة ({stBalance} ST)
          </Button>
        </div>
      </div>

      {/* أسفل اليسار: وحدة التحكم بالتحرك WASD */}
      <div className="absolute bottom-4 left-4 z-10 bg-black/60 backdrop-blur-md p-2.5 rounded-lg border border-white/10 flex flex-col items-center gap-1">
        <span className="text-[9px] font-mono text-muted-foreground">تحريك القائد (WASD)</span>
        <div className="grid grid-cols-3 gap-1">
          <div />
          <button
            onMouseDown={() => { ctrlRef.current.forward = true; setActiveKey("W"); }}
            onMouseUp={() => { ctrlRef.current.forward = false; setActiveKey(null); }}
            className={`p-1.5 rounded bg-white/10 hover:bg-white/20 text-white ${activeKey === "W" ? "bg-primary text-black" : ""}`}
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
          <div />

          <button
            onMouseDown={() => { ctrlRef.current.left = true; setActiveKey("A"); }}
            onMouseUp={() => { ctrlRef.current.left = false; setActiveKey(null); }}
            className={`p-1.5 rounded bg-white/10 hover:bg-white/20 text-white ${activeKey === "A" ? "bg-primary text-black" : ""}`}
          >
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button
            onMouseDown={() => { ctrlRef.current.backward = true; setActiveKey("S"); }}
            onMouseUp={() => { ctrlRef.current.backward = false; setActiveKey(null); }}
            className={`p-1.5 rounded bg-white/10 hover:bg-white/20 text-white ${activeKey === "S" ? "bg-primary text-black" : ""}`}
          >
            <ArrowDown className="h-3.5 w-3.5" />
          </button>
          <button
            onMouseDown={() => { ctrlRef.current.right = true; setActiveKey("D"); }}
            onMouseUp={() => { ctrlRef.current.right = false; setActiveKey(null); }}
            className={`p-1.5 rounded bg-white/10 hover:bg-white/20 text-white ${activeKey === "D" ? "bg-primary text-black" : ""}`}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

// دالة مساعدة لبناء مجسمات الشاشات الهولوغرافية في Three.js
function createTerminalMesh(THREE: any, colorHex: number, x: number, y: number, z: number, rotY: number) {
  const group = new THREE.Group();
  group.position.set(x, y, z);
  group.rotation.y = rotY;

  // Base Stand
  const standGeo = new THREE.CylinderGeometry(0.1, 0.25, 1.4, 12);
  const standMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.8 });
  group.add(new THREE.Mesh(standGeo, standMat));

  // Hologram Screen
  const screenGeo = new THREE.PlaneGeometry(1.6, 1);
  const screenMat = new THREE.MeshBasicMaterial({
    color: colorHex,
    wireframe: true,
    transparent: true,
    opacity: 0.75,
    side: THREE.DoubleSide
  });
  const screen = new THREE.Mesh(screenGeo, screenMat);
  screen.position.y = 0.9;
  group.add(screen);

  return group;
}
