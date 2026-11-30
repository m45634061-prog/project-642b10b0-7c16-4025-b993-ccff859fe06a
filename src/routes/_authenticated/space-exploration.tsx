import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { 
  Compass, 
  Rocket, 
  Globe2, 
  Layers, 
  Sparkles, 
  ArrowUp, 
  ArrowDown, 
  ArrowLeft, 
  ArrowRight,
  ExternalLink,
  Shield,
  FlaskConical,
  GraduationCap,
  Home
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/_authenticated/space-exploration")({
  head: () => ({
    meta: [
      { title: "استكشاف الفضاء 3D — STORM WORLD" },
      { name: "description", content: "المركز الفضائي ثلاثي الأبعاد وبوابات استكشاف الكواكب في STORM WORLD." },
      { property: "og:title", content: "استكشاف الفضاء 3D — STORM WORLD" },
      { property: "og:description", content: "تجول في المحطة المدارية، اعبر البوابات، وأطلق المسابير لاستكشاف الكواكب." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SpaceExploration3DPage,
});

const PLANETS_DATA = {
  earth: {
    nameAr: "كوكب الأرض المداري",
    descAr: "المهد البشري ونقطة انطلاق جميع بعثات STORM الفضائية.",
    color: 0x2563eb,
    size: 2.5,
    distance: 18,
    gravity: "9.8 m/s²",
    temp: "+15°C"
  },
  mars: {
    nameAr: "الكوكب الأحمر (المريخ)",
    descAr: "موقع مستعمرة الأبحاث الجيولوجية ومحطات استخراج الجليد المائي.",
    color: 0xe11d48,
    size: 1.8,
    distance: 28,
    gravity: "3.7 m/s²",
    temp: "-60°C"
  },
  jupiter: {
    nameAr: "عملاق الغاز (المشتري)",
    descAr: "منطقة حقول الإشعاع الكهرومغناطيسي واستخراج وقود الاندماج.",
    color: 0xd97706,
    size: 4.5,
    distance: 42,
    gravity: "24.8 m/s²",
    temp: "-110°C"
  }
};

function SpaceExploration3DPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [targetPlanet, setTargetPlanet] = useState<"earth" | "mars" | "jupiter">("earth");
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [probeLaunched, setProbeLaunched] = useState(false);
  const [probesCount, setProbesCount] = useState(1);
  const navigate = useNavigate();

  const ctrlRef = useRef({
    forward: false,
    backward: false,
    left: false,
    right: false,
    focusPlanet: "earth" as "earth" | "mars" | "jupiter",
    launchProbe: false
  });

  useEffect(() => {
    let isCancelled = false;

    async function init3DWorld() {
      if (!containerRef.current) return;
      const THREE = await import("three");
      if (isCancelled) return;

      const width = containerRef.current.clientWidth;
      const height = containerRef.current.clientHeight || 560;

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x02040b);
      scene.fog = new THREE.FogExp2(0x030612, 0.008);

      const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1500);
      camera.position.set(0, 5, 14);

      const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      containerRef.current.innerHTML = "";
      containerRef.current.appendChild(renderer.domElement);

      // Lighting
      const ambient = new THREE.AmbientLight(0x223355, 1.4);
      scene.add(ambient);

      const sunLight = new THREE.DirectionalLight(0xfff5e6, 2.5);
      sunLight.position.set(50, 40, 20);
      scene.add(sunLight);

      // Cosmic Deep Starfield
      const starGeo = new THREE.BufferGeometry();
      const sCount = 2000;
      const sPos = new Float32Array(sCount * 3);
      for (let i = 0; i < sCount * 3; i += 3) {
        sPos[i] = (Math.random() - 0.5) * 400;
        sPos[i + 1] = (Math.random() - 0.5) * 300;
        sPos[i + 2] = (Math.random() - 0.5) * 400;
      }
      starGeo.setAttribute("position", new THREE.BufferAttribute(sPos, 3));
      const starMat = new THREE.PointsMaterial({ color: 0x93c5fd, size: 0.9 });
      const stars = new THREE.Points(starGeo, starMat);
      scene.add(stars);

      // Central Space Station Platform (Hub Deck)
      const hubGeo = new THREE.CylinderGeometry(15, 16, 0.8, 36);
      const hubMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.2, metalness: 0.8 });
      const hubPlatform = new THREE.Mesh(hubGeo, hubMat);
      hubPlatform.position.y = -0.4;
      scene.add(hubPlatform);

      // Outer Glow Ring
      const glowRingGeo = new THREE.RingGeometry(15.2, 15.6, 36);
      const glowRingMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff, side: THREE.DoubleSide });
      const glowRing = new THREE.Mesh(glowRingGeo, glowRingMat);
      glowRing.rotation.x = Math.PI / 2;
      scene.add(glowRing);

      // Warp Portals to Sectors
      const portalsGroup = new THREE.Group();
      
      // Portal 1: Lecture Hall (North)
      const p1 = createPortalGate(THREE, 0x38bdf8, 0, 1.8, -12, 0);
      portalsGroup.add(p1);

      // Portal 2: Virtual Lab (East)
      const p2 = createPortalGate(THREE, 0x10b981, 12, 1.8, 0, -Math.PI / 2);
      portalsGroup.add(p2);

      // Portal 3: Space Home (West)
      const p3 = createPortalGate(THREE, 0xa855f7, -12, 1.8, 0, Math.PI / 2);
      portalsGroup.add(p3);

      // Portal 4: Galactic Alliance (South)
      const p4 = createPortalGate(THREE, 0xf59e0b, 0, 1.8, 12, Math.PI);
      portalsGroup.add(p4);

      scene.add(portalsGroup);

      // Celestial Planets in Orbit
      // 1. Earth
      const earthMesh = new THREE.Mesh(
        new THREE.SphereGeometry(2.5, 32, 32),
        new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.5, metalness: 0.2 })
      );
      earthMesh.position.set(22, 14, -30);
      scene.add(earthMesh);

      // 2. Mars
      const marsMesh = new THREE.Mesh(
        new THREE.SphereGeometry(1.8, 28, 28),
        new THREE.MeshStandardMaterial({ color: 0xe11d48, roughness: 0.6 })
      );
      marsMesh.position.set(-35, 18, -45);
      scene.add(marsMesh);

      // 3. Jupiter
      const jupiterMesh = new THREE.Mesh(
        new THREE.SphereGeometry(4.8, 36, 36),
        new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.4 })
      );
      jupiterMesh.position.set(60, 25, -70);
      scene.add(jupiterMesh);

      // Astronaut Avatar
      const avatarGroup = new THREE.Group();
      avatarGroup.position.set(0, 0.7, 0);

      const aBody = new THREE.Mesh(
        new THREE.CylinderGeometry(0.35, 0.3, 1.1, 16),
        new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.3 })
      );
      avatarGroup.add(aBody);

      const aHead = new THREE.Mesh(
        new THREE.SphereGeometry(0.32, 16, 16),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.1, metalness: 0.8 })
      );
      aHead.position.y = 0.8;
      avatarGroup.add(aHead);

      const aVisor = new THREE.Mesh(
        new THREE.BoxGeometry(0.34, 0.15, 0.15),
        new THREE.MeshBasicMaterial({ color: 0x00f0ff })
      );
      aVisor.position.set(0, 0.82, -0.26);
      avatarGroup.add(aVisor);

      scene.add(avatarGroup);

      // Active Probes Group
      const probesGroup = new THREE.Group();
      scene.add(probesGroup);

      let animId: number;
      let clock = new THREE.Clock();

      const animate = () => {
        animId = requestAnimationFrame(animate);
        const delta = clock.getDelta();
        const time = clock.getElapsedTime();

        // Planet rotations
        earthMesh.rotation.y += 0.008;
        marsMesh.rotation.y += 0.006;
        jupiterMesh.rotation.y += 0.004;

        // Portals energy swirl
        portalsGroup.children.forEach((p, idx) => {
          const innerRing = p.children[1];
          if (innerRing) innerRing.rotation.z = time * (1.5 + idx * 0.2);
        });

        // Handle Probe Launching
        if (ctrlRef.current.launchProbe) {
          ctrlRef.current.launchProbe = false;
          const probe = new THREE.Mesh(
            new THREE.ConeGeometry(0.2, 0.8, 8),
            new THREE.MeshBasicMaterial({ color: 0xfacc15 })
          );
          probe.position.copy(avatarGroup.position);
          probe.position.y += 1.5;
          probe.rotation.x = -Math.PI / 3;

          const target = 
            ctrlRef.current.focusPlanet === "earth" ? earthMesh.position :
            ctrlRef.current.focusPlanet === "mars" ? marsMesh.position : jupiterMesh.position;

          probe.userData = { target, speed: 25 };
          probesGroup.add(probe);
        }

        // Animate Flying Probes
        probesGroup.children.forEach((pr) => {
          const target = pr.userData.target;
          pr.lookAt(target);
          pr.translateZ(pr.userData.speed * delta);
        });

        // Avatar WASD Movements
        const speed = 5.2 * delta;
        const rotSpeed = 2.4 * delta;

        if (ctrlRef.current.left) avatarGroup.rotation.y += rotSpeed;
        if (ctrlRef.current.right) avatarGroup.rotation.y -= rotSpeed;
        if (ctrlRef.current.forward) avatarGroup.translateZ(-speed);
        if (ctrlRef.current.backward) avatarGroup.translateZ(speed);

        // Limit avatar within platform boundary
        const dist = Math.sqrt(avatarGroup.position.x ** 2 + avatarGroup.position.z ** 2);
        if (dist > 14) {
          avatarGroup.position.x = (avatarGroup.position.x / dist) * 14;
          avatarGroup.position.z = (avatarGroup.position.z / dist) * 14;
        }

        // Camera follow
        const targetCamX = avatarGroup.position.x + Math.sin(avatarGroup.rotation.y) * 5;
        const targetCamZ = avatarGroup.position.z + Math.cos(avatarGroup.rotation.y) * 5;
        camera.position.x += (targetCamX - camera.position.x) * 0.1;
        camera.position.z += (targetCamZ - camera.position.z) * 0.1;
        camera.position.y = avatarGroup.position.y + 2.8;
        camera.lookAt(avatarGroup.position.x, avatarGroup.position.y + 1, avatarGroup.position.z);

        renderer.render(scene, camera);
      };

      animate();
      setIsLoaded(true);

      const onResize = () => {
        if (!containerRef.current) return;
        const w = containerRef.current.clientWidth;
        const h = containerRef.current.clientHeight || 560;
        camera.aspect = w / h;
        camera.updateProjectionMatrix;
        renderer.setSize(w, h);
      };

      window.addEventListener("resize", onResize);

      return () => {
        window.removeEventListener("resize", onResize);
        cancelAnimationFrame(animId);
        renderer.dispose();
      };
    }

    init3DWorld();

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

  const selectPlanet = (planet: "earth" | "mars" | "jupiter") => {
    setTargetPlanet(planet);
    ctrlRef.current.focusPlanet = planet;
  };

  const launchProbeAction = () => {
    ctrlRef.current.launchProbe = true;
    setProbeLaunched(true);
    setProbesCount((prev) => prev + 1);
    setTimeout(() => setProbeLaunched(false), 2500);
  };

  return (
    <div className="space-y-4" dir="rtl">
      {/* شريط رأس الصفحة */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-border/60 pb-3">
        <div>
          <div className="flex items-center gap-2 text-primary font-mono text-xs tracking-wider">
            <Compass className="h-4 w-4" />
            <span>CENTRAL HUB // SECTOR-01</span>
          </div>
          <h1 className="text-xl md:text-2xl font-bold tracking-tight">
            المركز الكوني المداري واستكشاف الكواكب 3D
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="outline" className="border-primary/40 bg-primary/10 text-primary font-mono text-xs">
            بوابات العبور: 4 قطاعات متصلة
          </Badge>
          <Button
            size="sm"
            onClick={launchProbeAction}
            className="gap-2 font-bold text-xs bg-amber-500 hover:bg-amber-400 text-black"
          >
            <Rocket className="h-3.5 w-3.5" />
            {probeLaunched ? "تم إطلاق المسبار..." : `إطلاق مسبار نحو ${PLANETS_DATA[targetPlanet].nameAr}`}
          </Button>
        </div>
      </div>

      {/* شاشة العرض ثلاثي الأبعاد 3D WebGL Canvas */}
      <div className="relative w-full h-[540px] md:h-[620px] rounded-xl overflow-hidden border border-border/80 shadow-2xl bg-black">
        <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

        {!isLoaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 text-white z-20 space-y-3">
            <Sparkles className="h-8 w-8 text-primary animate-spin" />
            <p className="font-mono text-sm">جاري تهيئة المحطة المدارية وحقل الكواكب 3D...</p>
          </div>
        )}

        {/* أعلى اليسار: اختيار الكواكب للرصد والاستكشاف */}
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-2 bg-black/70 backdrop-blur-md p-3 rounded-xl border border-white/10 text-xs">
          <span className="text-[11px] font-mono text-primary flex items-center gap-1.5">
            <Globe2 className="h-3.5 w-3.5" /> مسح الأجرام المجاورة
          </span>
          <div className="flex gap-1.5">
            <Button
              size="sm"
              variant={targetPlanet === "earth" ? "default" : "outline"}
              onClick={() => selectPlanet("earth")}
              className="h-7 text-xs px-2.5 bg-black/40"
            >
              الأرض
            </Button>
            <Button
              size="sm"
              variant={targetPlanet === "mars" ? "default" : "outline"}
              onClick={() => selectPlanet("mars")}
              className="h-7 text-xs px-2.5 bg-black/40"
            >
              المريخ
            </Button>
            <Button
              size="sm"
              variant={targetPlanet === "jupiter" ? "default" : "outline"}
              onClick={() => selectPlanet("jupiter")}
              className="h-7 text-xs px-2.5 bg-black/40"
            >
              المشتري
            </Button>
          </div>

          <div className="pt-2 border-t border-white/10 text-[11px] space-y-1">
            <p className="font-bold text-white">{PLANETS_DATA[targetPlanet].nameAr}</p>
            <p className="text-muted-foreground text-[10px] leading-relaxed max-w-xs">
              {PLANETS_DATA[targetPlanet].descAr}
            </p>
            <div className="flex gap-3 pt-1 text-[10px] font-mono text-cyan-400">
              <span>الجاذبية: {PLANETS_DATA[targetPlanet].gravity}</span>
              <span>الحرارة: {PLANETS_DATA[targetPlanet].temp}</span>
            </div>
          </div>
        </div>

        {/* أعلى اليمين: بوابات العبور السريع إلى القطاعات المتصلة */}
        <div className="absolute top-4 right-4 z-10 flex flex-col gap-1.5 bg-black/70 backdrop-blur-md p-3 rounded-xl border border-white/10 text-xs text-right max-w-xs">
          <span className="text-[11px] font-mono text-cyan-400 flex items-center justify-end gap-1.5">
            بوابات العبور الكونية (Warp Gates) <Layers className="h-3.5 w-3.5" />
          </span>
          <p className="text-[10px] text-muted-foreground mb-1">
            اقترب بشخصيتك أو انقر للدخول الفوري للقطاع:
          </p>
          <div className="grid grid-cols-2 gap-1.5">
            <Button asChild size="sm" variant="outline" className="h-7 text-[11px] bg-black/40 border-sky-500/40 text-sky-300">
              <Link to="/lectures">
                <GraduationCap className="h-3 w-3 ml-1" /> قاعة المحاضرات
              </Link>
            </Button>
            <Button asChild size="sm" variant="outline" className="h-7 text-[11px] bg-black/40 border-emerald-500/40 text-emerald-300">
              <Link to="/virtual-lab">
                <FlaskConical className="h-3 w-3 ml-1" /> المختبر
              </Link>
            </Button>
            <Button asChild size="sm" variant="outline" className="h-7 text-[11px] bg-black/40 border-purple-500/40 text-purple-300">
              <Link to="/space-home">
                <Home className="h-3 w-3 ml-1" /> المنزل المداري
              </Link>
            </Button>
            <Button asChild size="sm" variant="outline" className="h-7 text-[11px] bg-black/40 border-amber-500/40 text-amber-300">
              <Link to="/galactic-alliance">
                <Shield className="h-3 w-3 ml-1" /> التحالف المجري
              </Link>
            </Button>
          </div>
        </div>

        {/* أسفل اليسار: أزرار تحريك الشخصية WASD */}
        <div className="absolute bottom-4 left-4 z-10 bg-black/60 backdrop-blur-md p-2.5 rounded-lg border border-white/10 flex flex-col items-center gap-1">
          <span className="text-[9px] font-mono text-muted-foreground">تحريك الأفاتار (WASD)</span>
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
    </div>
  );
}

// دالة مساعدة لإنشاء بوابات العبور الكونية الدائرية في المشهد
function createPortalGate(THREE: any, colorHex: number, x: number, y: number, z: number, rotY: number) {
  const group = new THREE.Group();
  group.position.set(x, y, z);
  group.rotation.y = rotY;

  // Outer Arch Frame
  const frameGeo = new THREE.TorusGeometry(2, 0.12, 16, 32);
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.9, roughness: 0.2 });
  const frame = new THREE.Mesh(frameGeo, frameMat);
  group.add(frame);

  // Inner Swirling Energy Ring
  const energyGeo = new THREE.RingGeometry(0.2, 1.9, 24);
  const energyMat = new THREE.MeshBasicMaterial({
    color: colorHex,
    wireframe: true,
    transparent: true,
    opacity: 0.7,
    side: THREE.DoubleSide
  });
  const energy = new THREE.Mesh(energyGeo, energyMat);
  group.add(energy);

  return group;
}
