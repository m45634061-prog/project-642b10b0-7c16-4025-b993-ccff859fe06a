import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";
import * as THREE from "three";
import { 
  Home, 
  Palette, 
  Sparkles, 
  User, 
  Shield, 
  Coins, 
  Check, 
  RotateCw, 
  ArrowRight,
  Bot,
  Radio,
  Cpu
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const Route = createFileRoute("/_authenticated/space-home")({
  head: () => ({
    meta: [
      { title: "المنزل الفضائي وتخصيص الأفاتار 3D — STORM WORLD" },
      { name: "description", content: "مقرك المداري الشخصي وغرفة تخصيص شخصية رائد الفضاء ثلاثية الأبعاد." },
      { property: "og:title", content: "المنزل الفضائي 3D — STORM WORLD" },
      { property: "og:description", content: "تخصيص بدلة الفضاء، المقتنيات، والأثاث المداري بتقنية WebGL." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SpaceHome3DPage,
});

// Customization options
const SUIT_COLORS = [
  { id: "cyan", name: "أزرق نيون STORM", hex: 0x00f0ff, css: "#00f0ff" },
  { id: "gold", name: "شمسي ذهبي", hex: 0xffaa00, css: "#ffaa00" },
  { id: "purple", name: "سديم مجري", hex: 0xa855f7, css: "#a855f7" },
  { id: "stealth", name: "شبح فضائي داكن", hex: 0x1f2937, css: "#374151" },
  { id: "emerald", name: "بلوري كيميائي", hex: 0x10b981, css: "#10b981" }
];

const VISOR_COLORS = [
  { id: "gold", name: "عاكس ذهبي كلاسيكي", hex: 0xffcc00, css: "#ffcc00" },
  { id: "cyan", name: "هولوغرام نيون", hex: 0x00ffff, css: "#00ffff" },
  { id: "ruby", name: "ياقوتي ليزري", hex: 0xff0055, css: "#ff0055" }
];

const HABITAT_ITEMS = [
  { id: "zero_g_chair", name: "كرسي انعدام الجاذبية", price: 50, owned: true, icon: "🪑" },
  { id: "hydro_plant", name: "محطة النباتات المدارية", price: 80, owned: false, icon: "🌱" },
  { id: "meteor_stand", name: "قاعدة البلورات النيزكية", price: 120, owned: false, icon: "💎" },
  { id: "holo_pet", name: "روبوت الذكاء المرافق", price: 200, owned: false, icon: "🤖" }
];

function SpaceHome3DPage() {
  const mountRef = useRef<HTMLDivElement>(null);
  
  // Customization state
  const [selectedSuit, setSelectedSuit] = useState(SUIT_COLORS[0]);
  const [selectedVisor, setSelectedVisor] = useState(VISOR_COLORS[0]);
  const [userCoins, setUserCoins] = useState(350);
  const [items, setItems] = useState(HABITAT_ITEMS);
  const [activeTab, setActiveTab] = useState<"avatar" | "habitat">("avatar");

  // Three.js References
  const sceneRef = useRef<THREE.Scene | null>(null);
  const avatarGroupRef = useRef<THREE.Group | null>(null);
  const suitMeshRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const visorMeshRef = useRef<THREE.MeshPhysicalMaterial | null>(null);
  const animFrameIdRef = useRef<number | null>(null);
  const isDraggingRef = useRef(false);
  const prevMousePosRef = useRef({ x: 0, y: 0 });

  // Initialize 3D Orbital Habitat
  useEffect(() => {
    if (!mountRef.current) return;
    const container = mountRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight || 520;

    // 1. Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050814);
    scene.fog = new THREE.FogExp2(0x050814, 0.02);
    sceneRef.current = scene;

    // 2. Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 1.8, 6.5);
    camera.lookAt(0, 1.2, 0);

    // 3. Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // 4. Lights
    const ambientLight = new THREE.AmbientLight(0x223355, 1.5);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(5, 10, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(selectedSuit.hex, 2.5);
    rimLight.position.set(-5, 5, -5);
    scene.add(rimLight);

    // 5. Orbital Room Dome & Planet Earth
    // Distant Starfield
    const starCount = 600;
    const starGeo = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount * 3; i += 3) {
      starPositions[i] = (Math.random() - 0.5) * 80;
      starPositions[i + 1] = (Math.random() - 0.5) * 80;
      starPositions[i + 2] = -25 - Math.random() * 30;
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.1 });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Distant Orbiting Earth Sphere
    const earthGeo = new THREE.SphereGeometry(12, 32, 32);
    const earthMat = new THREE.MeshStandardMaterial({
      color: 0x1d4ed8,
      emissive: 0x0c2461,
      roughness: 0.6
    });
    const earth = new THREE.Mesh(earthGeo, earthMat);
    earth.position.set(16, -14, -20);
    scene.add(earth);

    // Glowing Habitat Floor Platform
    const floorGeo = new THREE.CylinderGeometry(3.2, 3.5, 0.4, 32);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      metalness: 0.85,
      roughness: 0.2
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.position.y = -0.2;
    scene.add(floor);

    // Neon Floor Ring
    const ringGeo = new THREE.RingGeometry(2.8, 2.95, 48);
    const ringMat = new THREE.MeshBasicMaterial({
      color: selectedSuit.hex,
      side: THREE.DoubleSide
    });
    const neonRing = new THREE.Mesh(ringGeo, ringMat);
    neonRing.rotation.x = Math.PI / 2;
    neonRing.position.y = 0.02;
    scene.add(neonRing);

    // 6. Build Astronaut 3D Avatar
    const avatarGroup = new THREE.Group();
    avatarGroup.position.set(0, 0.2, 0);

    // Suit Material
    const suitMat = new THREE.MeshStandardMaterial({
      color: selectedSuit.hex,
      roughness: 0.35,
      metalness: 0.5
    });
    suitMeshRef.current = suitMat;

    // Visor Material
    const visorMat = new THREE.MeshPhysicalMaterial({
      color: selectedVisor.hex,
      emissive: selectedVisor.hex,
      emissiveIntensity: 0.6,
      roughness: 0.05,
      metalness: 0.95,
      reflectivity: 1.0,
      clearcoat: 1.0
    });
    visorMeshRef.current = visorMat;

    const darkTrimMat = new THREE.MeshStandardMaterial({
      color: 0x111827,
      roughness: 0.6
    });

    // Torso / Suit Body
    const torsoGeo = new THREE.CylinderGeometry(0.5, 0.42, 1.1, 16);
    const torso = new THREE.Mesh(torsoGeo, suitMat);
    torso.position.y = 1.35;
    avatarGroup.add(torso);

    // Chest Plate & Life Support Module
    const chestGeo = new THREE.BoxGeometry(0.55, 0.4, 0.2);
    const chest = new THREE.Mesh(chestGeo, darkTrimMat);
    chest.position.set(0, 1.45, 0.3);
    avatarGroup.add(chest);

    // Jetpack Backpack
    const packGeo = new THREE.BoxGeometry(0.7, 0.8, 0.35);
    const pack = new THREE.Mesh(packGeo, darkTrimMat);
    pack.position.set(0, 1.4, -0.35);
    avatarGroup.add(pack);

    // Helmet Sphere
    const helmetGeo = new THREE.SphereGeometry(0.42, 24, 24);
    const helmet = new THREE.Mesh(helmetGeo, suitMat);
    helmet.position.y = 2.15;
    avatarGroup.add(helmet);

    // Helmet Visor
    const visorGeo = new THREE.SphereGeometry(0.35, 24, 24, 0, Math.PI, 0, Math.PI * 0.7);
    const visor = new THREE.Mesh(visorGeo, visorMat);
    visor.position.set(0, 2.15, 0.12);
    visor.rotation.y = -Math.PI / 2;
    avatarGroup.add(visor);

    // Arms
    const armGeo = new THREE.CylinderGeometry(0.14, 0.12, 0.8, 12);
    const leftArm = new THREE.Mesh(armGeo, suitMat);
    leftArm.position.set(-0.65, 1.3, 0);
    leftArm.rotation.z = 0.2;
    avatarGroup.add(leftArm);

    const rightArm = new THREE.Mesh(armGeo, suitMat);
    rightArm.position.set(0.65, 1.3, 0);
    rightArm.rotation.z = -0.2;
    avatarGroup.add(rightArm);

    // Legs
    const legGeo = new THREE.CylinderGeometry(0.18, 0.14, 0.9, 12);
    const leftLeg = new THREE.Mesh(legGeo, suitMat);
    leftLeg.position.set(-0.25, 0.45, 0);
    avatarGroup.add(leftLeg);

    const rightLeg = new THREE.Mesh(legGeo, suitMat);
    rightLeg.position.set(0.25, 0.45, 0);
    avatarGroup.add(rightLeg);

    // Space Boots
    const bootGeo = new THREE.BoxGeometry(0.24, 0.16, 0.36);
    const leftBoot = new THREE.Mesh(bootGeo, darkTrimMat);
    leftBoot.position.set(-0.25, 0.08, 0.05);
    avatarGroup.add(leftBoot);

    const rightBoot = new THREE.Mesh(bootGeo, darkTrimMat);
    rightBoot.position.set(0.25, 0.08, 0.05);
    avatarGroup.add(rightBoot);

    scene.add(avatarGroup);
    avatarGroupRef.current = avatarGroup;

    // 7. Mouse Orbit Drag Controls
    const onMouseDown = (e: MouseEvent) => {
      isDraggingRef.current = true;
      prevMousePosRef.current = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDraggingRef.current || !avatarGroupRef.current) return;
      const deltaX = e.clientX - prevMousePosRef.current.x;
      avatarGroupRef.current.rotation.y += deltaX * 0.012;
      prevMousePosRef.current = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDraggingRef.current = false;
    };

    const domElement = renderer.domElement;
    domElement.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);

    // 8. Animation Loop
    let clock = new THREE.Clock();
    const animate = () => {
      const elapsed = clock.getElapsedTime();

      // Slow Earth rotation
      earth.rotation.y += 0.001;

      // Subtle zero-gravity float for avatar
      if (avatarGroupRef.current) {
        avatarGroupRef.current.position.y = 0.2 + Math.sin(elapsed * 2) * 0.05;
      }

      renderer.render(scene, camera);
      animFrameIdRef.current = requestAnimationFrame(animate);
    };
    animate();

    // 9. Resize Handling
    const handleResize = () => {
      if (!mountRef.current || !camera) return;
      const newW = mountRef.current.clientWidth;
      const newH = mountRef.current.clientHeight || 520;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      domElement.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current);
      renderer.dispose();
    };
  }, []);

  // Update Suit Color in Realtime
  useEffect(() => {
    if (suitMeshRef.current) {
      suitMeshRef.current.color.setHex(selectedSuit.hex);
    }
  }, [selectedSuit]);

  // Update Visor Color in Realtime
  useEffect(() => {
    if (visorMeshRef.current) {
      visorMeshRef.current.color.setHex(selectedVisor.hex);
      visorMeshRef.current.emissive.setHex(selectedVisor.hex);
    }
  }, [selectedVisor]);

  // Buy Habitat Item with ST
  const handleBuyItem = (item: typeof HABITAT_ITEMS[0]) => {
    if (item.owned || userCoins < item.price) return;
    setUserCoins((c) => c - item.price);
    setItems((prev) =>
      prev.map((it) => (it.id === item.id ? { ...it, owned: true } : it))
    );
  };

  return (
    <div className="min-h-screen bg-background text-foreground pb-12 font-sans" dir="rtl">
      {/* Header */}
      <div className="border-b border-border/40 bg-card/60 backdrop-blur-md px-6 py-4 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-primary/10 border border-primary/30 text-primary">
              <Home className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold tracking-tight">المنزل الفضائي وتخصيص الأفاتار 3D</h1>
                <Badge variant="outline" className="border-primary/40 text-primary bg-primary/5">
                  ORBITAL HABITAT
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">
                مقرك المداري الشخصي، تعديل بدلة الفضاء، وشراء أثاث الكابينة بعملة ST
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 px-3.5 py-1.5 rounded-lg text-xs">
              <Coins className="h-4 w-4 text-amber-400" />
              <span className="text-muted-foreground">رصيد عملة ST:</span>
              <span className="font-bold text-amber-400 font-mono text-sm">{userCoins} ST</span>
            </div>

            <Button asChild variant="outline" size="sm" className="border-border/60">
              <Link to="/dashboard">
                لوحة التحكم
                <ArrowRight className="h-4 w-4 mr-1.5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: 3D Viewport */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <Card className="border-border/50 bg-black/85 overflow-hidden shadow-2xl relative">
            <div className="absolute top-3 right-3 left-3 z-10 flex items-center justify-between pointer-events-none">
              <Badge className="bg-primary/20 text-primary border-primary/40 backdrop-blur-md">
                معاينة ثلاثية الأبعاد حية
              </Badge>
              <span className="text-xs text-muted-foreground bg-black/60 px-2.5 py-1 rounded-md border border-border/30 backdrop-blur-md">
                اسحب بالفأرة لتدوير الأفاتار 360°
              </span>
            </div>

            {/* Canvas */}
            <div 
              ref={mountRef} 
              className="w-full h-[480px] md:h-[540px] cursor-grab active:cursor-grabbing select-none"
            />

            <div className="p-3 bg-card/80 border-t border-border/40 backdrop-blur-md flex items-center justify-between text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <RotateCw className="h-3.5 w-3.5 text-primary" />
                <span>الوضعية: طفو في انعدام الجاذبية (Zero-G Float)</span>
              </div>
              <span>المدار: محطة STORM المدارية 420 كم فوق الأرض</span>
            </div>
          </Card>
        </div>

        {/* Right Column: Customization Tabs */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          
          {/* Navigation Tabs */}
          <div className="flex p-1 bg-secondary/40 rounded-xl border border-border/40">
            <button
              onClick={() => setActiveTab("avatar")}
              className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs font-semibold rounded-lg transition-all ${
                activeTab === "avatar" 
                  ? "bg-primary text-black shadow-md" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <User className="h-4 w-4" />
              تخصيص بدلة الأفاتار
            </button>
            <button
              onClick={() => setActiveTab("habitat")}
              className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs font-semibold rounded-lg transition-all ${
                activeTab === "habitat" 
                  ? "bg-primary text-black shadow-md" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Home className="h-4 w-4" />
              أثاث ومقتنيات المنزل
            </button>
          </div>

          {activeTab === "avatar" ? (
            /* Suit & Visor Options */
            <div className="space-y-5">
              {/* Suit Color Selection */}
              <Card className="border-border/40 bg-card/50 backdrop-blur-sm">
                <CardHeader className="py-3 px-4 border-b border-border/30">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-bold flex items-center gap-2">
                      <Palette className="h-4 w-4 text-primary" />
                      لون بدلة الفضاء النفاثة
                    </CardTitle>
                    <span className="text-xs text-primary font-mono">{selectedSuit.name}</span>
                  </div>
                </CardHeader>
                <CardContent className="p-4 grid grid-cols-5 gap-2.5">
                  {SUIT_COLORS.map((col) => (
                    <button
                      key={col.id}
                      onClick={() => setSelectedSuit(col)}
                      className={`h-12 rounded-xl flex items-center justify-center transition-all border-2 relative ${
                        selectedSuit.id === col.id 
                          ? "border-white scale-105 shadow-lg" 
                          : "border-transparent opacity-80 hover:opacity-100"
                      }`}
                      style={{ backgroundColor: col.css }}
                      title={col.name}
                    >
                      {selectedSuit.id === col.id && (
                        <Check className="h-5 w-5 text-black drop-shadow" />
                      )}
                    </button>
                  ))}
                </CardContent>
              </Card>

              {/* Helmet Visor Tint Selection */}
              <Card className="border-border/40 bg-card/50 backdrop-blur-sm">
                <CardHeader className="py-3 px-4 border-b border-border/30">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-bold flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-amber-400" />
                      درع زجاج الخوذة (Visor)
                    </CardTitle>
                    <span className="text-xs text-amber-400 font-mono">{selectedVisor.name}</span>
                  </div>
                </CardHeader>
                <CardContent className="p-4 grid grid-cols-3 gap-3">
                  {VISOR_COLORS.map((v) => (
                    <button
                      key={v.id}
                      onClick={() => setSelectedVisor(v)}
                      className={`p-3 rounded-xl border flex flex-col items-center gap-2 transition-all ${
                        selectedVisor.id === v.id
                          ? "border-primary bg-primary/10 shadow-md"
                          : "border-border/40 bg-secondary/30 hover:border-border"
                      }`}
                    >
                      <div 
                        className="w-8 h-8 rounded-full border shadow-inner"
                        style={{ backgroundColor: v.css }}
                      />
                      <span className="text-xs text-muted-foreground">{v.name}</span>
                    </button>
                  ))}
                </CardContent>
              </Card>

              {/* Status Info */}
              <div className="p-3 rounded-xl bg-primary/5 border border-primary/20 text-xs text-muted-foreground flex items-center gap-2.5">
                <Shield className="h-4 w-4 text-primary shrink-0" />
                <span>
                  يتم حفظ تخصيص الأفاتار وتطبيقه تلقائياً عند تجولك في قاعة المحاضرات والمركز المداري.
                </span>
              </div>
            </div>
          ) : (
            /* Habitat Furniture & Items */
            <div className="space-y-3">
              {items.map((item) => (
                <Card key={item.id} className="border-border/40 bg-card/40 backdrop-blur-sm">
                  <CardContent className="p-3.5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="text-2xl p-2 rounded-xl bg-secondary/60">
                        {item.icon}
                      </div>
                      <div>
                        <div className="font-semibold text-xs text-foreground">{item.name}</div>
                        <div className="text-[11px] text-muted-foreground mt-0.5">
                          {item.owned ? "تمت إضافته إلى مقرك المداري" : `السعر: ${item.price} ST`}
                        </div>
                      </div>
                    </div>

                    <div>
                      {item.owned ? (
                        <Badge variant="outline" className="border-emerald-500/40 text-emerald-400 bg-emerald-500/10 text-xs">
                          مُقتنى ✓
                        </Badge>
                      ) : (
                        <Button
                          size="sm"
                          onClick={() => handleBuyItem(item)}
                          disabled={userCoins < item.price}
                          className="bg-amber-500 hover:bg-amber-600 text-black font-bold text-xs h-8"
                        >
                          شراء ({item.price} ST)
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}

              <div className="p-3 rounded-xl bg-secondary/40 border border-border/40 text-xs text-muted-foreground text-center">
                اكسب المزيد من عملات **ST** بإجراء التجارب في المختبر وإتمام المهام العلمية!
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
