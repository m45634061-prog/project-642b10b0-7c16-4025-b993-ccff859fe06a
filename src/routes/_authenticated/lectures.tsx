import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { 
  GraduationCap, 
  Hand, 
  Maximize2, 
  RotateCw, 
  ZoomIn, 
  ZoomOut, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  Atom, 
  Globe, 
  Zap, 
  Layers,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  UserCheck
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/_authenticated/lectures")({
  head: () => ({
    meta: [
      { title: "قاعة المحاضرات 3D — STORM WORLD" },
      { name: "description", content: "قاعة المحاضرات الفضائية التفاعلية ثلاثية الأبعاد في STORM WORLD." },
      { property: "og:title", content: "قاعة المحاضرات 3D — STORM WORLD" },
      { property: "og:description", content: "ادخل بشخصيتك الافتراضية، تفاعل مع الهولوغرامات، وارفع يدك للمشاركة." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: StormLectureHall3DPage,
});

const SLIDES = [
  {
    title: "مقدمة في ميكانيكا الكم والفيزياء الفلكية",
    points: [
      "سلوك المادة في الحقول الثقالية الشديدة",
      "ازدواجية الموجة والجسيم وتأثير الملاحظ",
      "تطبيقات الاندماج في محركات السفر المجري"
    ],
    topic: "QUANTUM ASTROPHYSICS // 01"
  },
  {
    title: "هندسة الدفع الفضائي للمركبات الكبرى",
    points: [
      "مبدأ تسريع أيونات الزينون في المحركات الكهروحرارية",
      "تجاوز حاجز السرعة النوعية للوقود الكيميائي",
      "حماية نسيج المركبة من الإشعاعات الكونية العالية"
    ],
    topic: "IONIC PROPULSION // 02"
  },
  {
    title: "استعمار الكواكب وديناميكا الغلاف الجوي",
    points: [
      "إعادة تأهيل الأغلفة الجوية عبر المفاعلات المغناطيسية",
      "دور الجليد المائي في قطبي المريخ والقمر",
      "بناء شبكات طاقة تعتمد على حقول الجاذبية المتغيرة"
    ],
    topic: "TERRAFORMING // 03"
  }
];

function StormLectureHall3DPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeModel, setActiveModel] = useState<"earth" | "atom" | "engine">("earth");
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHandRaised, setIsHandRaised] = useState(false);
  const [isSeated, setIsSeated] = useState(false);
  const [modelScale, setModelScale] = useState(1);
  const [activeKey, setActiveKey] = useState<string | null>(null);

  // References to communicate with Three.js loop
  const controlsRef = useRef<{
    moveForward: boolean;
    moveBackward: boolean;
    moveLeft: boolean;
    moveRight: boolean;
    rotateLeft: boolean;
    rotateRight: boolean;
    setModelType: (type: "earth" | "atom" | "engine") => void;
    setModelScale: (scale: number) => void;
    setHandRaised: (raised: boolean) => void;
    setSeated: (seated: boolean) => void;
  }>({
    moveForward: false,
    moveBackward: false,
    moveLeft: false,
    moveRight: false,
    rotateLeft: false,
    rotateRight: false,
    setModelType: () => {},
    setModelScale: () => {},
    setHandRaised: () => {},
    setSeated: () => {}
  });

  useEffect(() => {
    let isCancelled = false;

    async function initThree() {
      if (!containerRef.current) return;
      const THREE = await import("three");
      if (isCancelled) return;

      const width = containerRef.current.clientWidth;
      const height = containerRef.current.clientHeight || 550;

      // 1. Scene
      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x050711);
      scene.fog = new THREE.FogExp2(0x060919, 0.015);

      // 2. Camera
      const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
      camera.position.set(0, 4, 12);

      // 3. Renderer
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      containerRef.current.innerHTML = "";
      containerRef.current.appendChild(renderer.domElement);

      // 4. Lights
      const ambientLight = new THREE.AmbientLight(0x405580, 1.2);
      scene.add(ambientLight);

      const podiumLight = new THREE.PointLight(0x00f0ff, 2.5, 30);
      podiumLight.position.set(0, 6, -6);
      scene.add(podiumLight);

      const overheadLight = new THREE.DirectionalLight(0xaaccff, 1.5);
      overheadLight.position.set(0, 20, 5);
      scene.add(overheadLight);

      // 5. Starfield Outside Dome
      const starsGeo = new THREE.BufferGeometry();
      const starCount = 1200;
      const starPositions = new Float32Array(starCount * 3);
      for (let i = 0; i < starCount * 3; i += 3) {
        starPositions[i] = (Math.random() - 0.5) * 160;
        starPositions[i + 1] = Math.random() * 80;
        starPositions[i + 2] = (Math.random() - 0.5) * 160;
      }
      starsGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
      const starsMat = new THREE.PointsMaterial({ color: 0x99ccff, size: 0.8, transparent: true, opacity: 0.85 });
      const stars = new THREE.Points(starsGeo, starsMat);
      scene.add(stars);

      // 6. Transparent Glass Dome
      const domeGeo = new THREE.SphereGeometry(35, 32, 24, 0, Math.PI * 2, 0, Math.PI / 2);
      const domeMat = new THREE.MeshBasicMaterial({
        color: 0x00d4ff,
        wireframe: true,
        transparent: true,
        opacity: 0.07
      });
      const dome = new THREE.Mesh(domeGeo, domeMat);
      scene.add(dome);

      // 7. Hall Floor & Tiered Seating
      const floorGeo = new THREE.CylinderGeometry(25, 25, 0.6, 40);
      const floorMat = new THREE.MeshStandardMaterial({
        color: 0x0a1024,
        roughness: 0.2,
        metalness: 0.8
      });
      const floor = new THREE.Mesh(floorGeo, floorMat);
      floor.position.y = -0.3;
      scene.add(floor);

      // Concentric glowing floor ring
      const ringGeo = new THREE.RingGeometry(5, 5.2, 40);
      const ringMat = new THREE.MeshBasicMaterial({ color: 0x00ffff, side: THREE.DoubleSide });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.02;
      scene.add(ring);

      // Student Seats in semi-circles
      const seatGroup = new THREE.Group();
      const seatGeo = new THREE.BoxGeometry(0.8, 0.6, 0.8);
      const seatMat = new THREE.MeshStandardMaterial({ color: 0x14203d, metalness: 0.5, roughness: 0.5 });
      for (let r = 8; r <= 16; r += 3.5) {
        const count = r * 2.5;
        for (let i = 0; i < count; i++) {
          const angle = (i / count) * Math.PI - Math.PI / 2;
          if (Math.abs(angle) < 1.3) {
            const seat = new THREE.Mesh(seatGeo, seatMat);
            seat.position.set(Math.sin(angle) * r, 0.3, Math.cos(angle) * r);
            seat.lookAt(0, 0.3, -6);
            seatGroup.add(seat);
          }
        }
      }
      scene.add(seatGroup);

      // 8. Lecturer Floating Avatar (Zero-G Professor)
      const lecturerGroup = new THREE.Group();
      lecturerGroup.position.set(0, 3.5, -6);

      // Lecturer Body
      const lBodyGeo = new THREE.CylinderGeometry(0.5, 0.4, 1.4, 16);
      const lBodyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.8, roughness: 0.3 });
      const lBody = new THREE.Mesh(lBodyGeo, lBodyMat);
      lecturerGroup.add(lBody);

      // Lecturer Helmet
      const lHeadGeo = new THREE.SphereGeometry(0.45, 20, 20);
      const lHeadMat = new THREE.MeshStandardMaterial({ color: 0x00f0ff, metalness: 0.9, roughness: 0.1 });
      const lHead = new THREE.Mesh(lHeadGeo, lHeadMat);
      lHead.position.y = 1.05;
      lecturerGroup.add(lHead);

      // Giant Hologram Crown / Lecturer Badge
      const crownGeo = new THREE.TorusGeometry(0.7, 0.04, 16, 32);
      const crownMat = new THREE.MeshBasicMaterial({ color: 0xffb703 });
      const crown = new THREE.Mesh(crownGeo, crownMat);
      crown.rotation.x = Math.PI / 2;
      crown.position.y = 1.7;
      lecturerGroup.add(crown);

      scene.add(lecturerGroup);

      // 9. Central Holographic Model Holder (Earth, Atom, Engine)
      const holoGroup = new THREE.Group();
      holoGroup.position.set(0, 2.5, -2);
      scene.add(holoGroup);

      // Earth Hologram
      const earthGroup = new THREE.Group();
      const earthGeo = new THREE.SphereGeometry(1.4, 32, 32);
      const earthMat = new THREE.MeshStandardMaterial({
        color: 0x1d4ed8,
        wireframe: true,
        emissive: 0x0d3b66,
        emissiveIntensity: 0.6
      });
      const earthMesh = new THREE.Mesh(earthGeo, earthMat);
      earthGroup.add(earthMesh);

      const earthCloudGeo = new THREE.SphereGeometry(1.45, 24, 24);
      const earthCloudMat = new THREE.MeshBasicMaterial({
        color: 0x00f0ff,
        wireframe: true,
        transparent: true,
        opacity: 0.25
      });
      earthGroup.add(new THREE.Mesh(earthCloudGeo, earthCloudMat));
      holoGroup.add(earthGroup);

      // Atom Hologram
      const atomGroup = new THREE.Group();
      const nucleusGeo = new THREE.SphereGeometry(0.5, 16, 16);
      const nucleusMat = new THREE.MeshStandardMaterial({ color: 0xff0055, emissive: 0xff0055, emissiveIntensity: 0.8 });
      atomGroup.add(new THREE.Mesh(nucleusGeo, nucleusMat));

      const ringColor = 0x00ffff;
      for (let i = 0; i < 3; i++) {
        const ringTorus = new THREE.TorusGeometry(1.6, 0.03, 16, 50);
        const ringMatAtom = new THREE.MeshBasicMaterial({ color: ringColor });
        const ringMesh = new THREE.Mesh(ringTorus, ringMatAtom);
        ringMesh.rotation.set(i * 1.1, i * 0.8, i * 0.5);
        atomGroup.add(ringMesh);
      }
      atomGroup.visible = false;
      holoGroup.add(atomGroup);

      // Engine Hologram
      const engineGroup = new THREE.Group();
      const cylGeo = new THREE.CylinderGeometry(0.4, 0.8, 2, 16);
      const cylMat = new THREE.MeshStandardMaterial({ color: 0x64748b, wireframe: true });
      engineGroup.add(new THREE.Mesh(cylGeo, cylMat));
      const coneGeo = new THREE.ConeGeometry(1, 1.5, 16);
      const coneMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true, transparent: true, opacity: 0.7 });
      const cone = new THREE.Mesh(coneGeo, coneMat);
      cone.position.y = -1.2;
      cone.rotation.x = Math.PI;
      engineGroup.add(cone);
      engineGroup.visible = false;
      holoGroup.add(engineGroup);

      // 10. Student Avatar (Your Player)
      const playerGroup = new THREE.Group();
      playerGroup.position.set(0, 0.8, 6);

      // Body
      const pBodyGeo = new THREE.CylinderGeometry(0.35, 0.3, 1.1, 16);
      const pBodyMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.3 });
      const pBody = new THREE.Mesh(pBodyGeo, pBodyMat);
      playerGroup.add(pBody);

      // Visor / Helmet
      const pHeadGeo = new THREE.SphereGeometry(0.32, 16, 16);
      const pHeadMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.1, metalness: 0.9 });
      const pHead = new THREE.Mesh(pHeadGeo, pHeadMat);
      pHead.position.y = 0.8;
      playerGroup.add(pHead);

      // Visor Glow
      const visorGeo = new THREE.BoxGeometry(0.35, 0.15, 0.2);
      const visorMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
      const visor = new THREE.Mesh(visorGeo, visorMat);
      visor.position.set(0, 0.82, -0.25);
      playerGroup.add(visor);

      // Hand Raise Light (Toggled on button click)
      const handLightGeo = new THREE.SphereGeometry(0.18, 12, 12);
      const handLightMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
      const handLight = new THREE.Mesh(handLightGeo, handLightMat);
      handLight.position.set(0.4, 1.5, 0);
      handLight.visible = false;
      playerGroup.add(handLight);

      scene.add(playerGroup);

      // 11. Connect control refs
      controlsRef.current.setModelType = (type) => {
        earthGroup.visible = type === "earth";
        atomGroup.visible = type === "atom";
        engineGroup.visible = type === "engine";
      };

      controlsRef.current.setModelScale = (scale) => {
        holoGroup.scale.set(scale, scale, scale);
      };

      controlsRef.current.setHandRaised = (raised) => {
        handLight.visible = raised;
      };

      controlsRef.current.setSeated = (seated) => {
        if (seated) {
          playerGroup.position.set(3, 0.5, 8);
          playerGroup.rotation.y = Math.PI;
        } else {
          playerGroup.position.set(0, 0.8, 6);
        }
      };

      // 12. Animation Loop
      let clock = new THREE.Clock();
      let animFrameId: number;

      const animate = () => {
        animFrameId = requestAnimationFrame(animate);
        const delta = clock.getDelta();
        const time = clock.getElapsedTime();

        // Stars slow rotation
        stars.rotation.y = time * 0.01;

        // Lecturer floating bobbing motion (Zero-G)
        lecturerGroup.position.y = 3.5 + Math.sin(time * 1.5) * 0.3;
        lecturerGroup.rotation.y = Math.sin(time * 0.5) * 0.2;
        crown.rotation.z = time * 0.8;

        // Hologram rotation
        earthGroup.rotation.y += 0.01;
        atomGroup.rotation.x += 0.015;
        atomGroup.rotation.y += 0.02;
        engineGroup.rotation.y += 0.012;

        // Avatar Movement Controls
        const ctrl = controlsRef.current;
        const moveSpeed = 4.5 * delta;
        const rotSpeed = 2.2 * delta;

        if (ctrl.rotateLeft) playerGroup.rotation.y += rotSpeed;
        if (ctrl.rotateRight) playerGroup.rotation.y -= rotSpeed;

        if (ctrl.moveForward) {
          playerGroup.translateZ(-moveSpeed);
        }
        if (ctrl.moveBackward) {
          playerGroup.translateZ(moveSpeed);
        }
        if (ctrl.moveLeft) {
          playerGroup.translateX(-moveSpeed);
        }
        if (ctrl.moveRight) {
          playerGroup.translateX(moveSpeed);
        }

        // Clamp boundaries within dome
        const dist = Math.sqrt(playerGroup.position.x ** 2 + playerGroup.position.z ** 2);
        if (dist > 18) {
          playerGroup.position.x = (playerGroup.position.x / dist) * 18;
          playerGroup.position.z = (playerGroup.position.z / dist) * 18;
        }

        // Camera Follows Avatar (Third-Person view)
        const targetCamX = playerGroup.position.x + Math.sin(playerGroup.rotation.y) * 4.5;
        const targetCamZ = playerGroup.position.z + Math.cos(playerGroup.rotation.y) * 4.5;
        camera.position.x += (targetCamX - camera.position.x) * 0.1;
        camera.position.z += (targetCamZ - camera.position.z) * 0.1;
        camera.position.y = playerGroup.position.y + 2.5;
        camera.lookAt(playerGroup.position.x, playerGroup.position.y + 1, playerGroup.position.z);

        renderer.render(scene, camera);
      };

      animate();
      setIsLoaded(true);

      // Handle Resize
      const handleResize = () => {
        if (!containerRef.current) return;
        const w = containerRef.current.clientWidth;
        const h = containerRef.current.clientHeight || 550;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      window.addEventListener("resize", handleResize);

      return () => {
        window.removeEventListener("resize", handleResize);
        cancelAnimationFrame(animFrameId);
        renderer.dispose();
      };
    }

    initThree();

    return () => {
      isCancelled = true;
    };
  }, []);

  // Keyboard controls listener
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (["KeyW", "ArrowUp"].includes(e.code)) {
        controlsRef.current.moveForward = true;
        setActiveKey("W");
      }
      if (["KeyS", "ArrowDown"].includes(e.code)) {
        controlsRef.current.moveBackward = true;
        setActiveKey("S");
      }
      if (["KeyA", "ArrowLeft"].includes(e.code)) {
        controlsRef.current.rotateLeft = true;
        setActiveKey("A");
      }
      if (["KeyD", "ArrowRight"].includes(e.code)) {
        controlsRef.current.rotateRight = true;
        setActiveKey("D");
      }
      if (e.code === "KeyE") {
        toggleSeat();
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (["KeyW", "ArrowUp"].includes(e.code)) controlsRef.current.moveForward = false;
      if (["KeyS", "ArrowDown"].includes(e.code)) controlsRef.current.moveBackward = false;
      if (["KeyA", "ArrowLeft"].includes(e.code)) controlsRef.current.rotateLeft = false;
      if (["KeyD", "ArrowRight"].includes(e.code)) controlsRef.current.rotateRight = false;
      setActiveKey(null);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [isSeated]);

  const switchModel = (type: "earth" | "atom" | "engine") => {
    setActiveModel(type);
    controlsRef.current.setModelType(type);
  };

  const zoomHolo = (delta: number) => {
    const next = Math.max(0.6, Math.min(2.0, modelScale + delta));
    setModelScale(next);
    controlsRef.current.setModelScale(next);
  };

  const toggleHand = () => {
    const next = !isHandRaised;
    setIsHandRaised(next);
    controlsRef.current.setHandRaised(next);
  };

  const toggleSeat = () => {
    const next = !isSeated;
    setIsSeated(next);
    controlsRef.current.setSeated(next);
  };

  return (
    <div className="space-y-4" dir="rtl">
      {/* شريط العنوان التوجيهي */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-border/60 pb-3">
        <div>
          <div className="flex items-center gap-2 text-primary font-mono text-xs tracking-wider">
            <GraduationCap className="h-4 w-4" />
            <span>STORM LECTURE HALL 3D // SECTOR-06</span>
          </div>
          <h1 className="text-xl md:text-2xl font-bold tracking-tight">
            قاعة المحاضرات الفضائية الكبرى (3D Live Hall)
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="outline" className="border-emerald-500/40 bg-emerald-500/10 text-emerald-400 font-mono text-xs">
            المحاضر: متصل (انعدام جاذبية)
          </Badge>
          <Badge variant="outline" className="border-primary/40 bg-primary/10 text-primary font-mono text-xs">
            المنظور: شخص ثالث (WASD)
          </Badge>
        </div>
      </div>

      {/* نافذة المحاكاة ثلاثية الأبعاد 3D WebGL Canvas */}
      <div className="relative w-full h-[540px] md:h-[620px] rounded-xl overflow-hidden border border-border/80 shadow-2xl bg-black">
        {/* Canvas الحقيقي */}
        <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

        {!isLoaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 text-white z-20 space-y-3">
            <Sparkles className="h-8 w-8 text-primary animate-spin" />
            <p className="font-mono text-sm">جاري تشييد القاعة المدارية وتحميل المحرك ثلاثي الأبعاد...</p>
          </div>
        )}

        {/* الواجهة الهولوغرافية العائمة فوق المشهد (HUD Overlay) */}
        
        {/* أعلى اليسار: التحكم بالمجسمات الهولوغرافية */}
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-2 bg-black/60 backdrop-blur-md p-2.5 rounded-lg border border-white/10 text-xs">
          <span className="text-[11px] font-mono text-primary flex items-center gap-1">
            <Layers className="h-3.5 w-3.5" /> الهولوغرام المركزي
          </span>
          <div className="flex gap-1.5">
            <Button
              variant={activeModel === "earth" ? "default" : "outline"}
              size="sm"
              onClick={() => switchModel("earth")}
              className="h-7 text-xs px-2 gap-1 bg-black/40"
            >
              <Globe className="h-3 w-3" /> كوكب الأرض
            </Button>
            <Button
              variant={activeModel === "atom" ? "default" : "outline"}
              size="sm"
              onClick={() => switchModel("atom")}
              className="h-7 text-xs px-2 gap-1 bg-black/40"
            >
              <Atom className="h-3 w-3" /> نموذج الذرة
            </Button>
            <Button
              variant={activeModel === "engine" ? "default" : "outline"}
              size="sm"
              onClick={() => switchModel("engine")}
              className="h-7 text-xs px-2 gap-1 bg-black/40"
            >
              <Zap className="h-3 w-3" /> محرك الأيونات
            </Button>
          </div>
          <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[10px] text-muted-foreground">
            <span>التكبير: {(modelScale * 100).toFixed(0)}%</span>
            <div className="flex gap-1">
              <button
                onClick={() => zoomHolo(-0.2)}
                className="p-1 rounded bg-white/10 hover:bg-white/20 text-white"
              >
                <ZoomOut className="h-3 w-3" />
              </button>
              <button
                onClick={() => zoomHolo(0.2)}
                className="p-1 rounded bg-white/10 hover:bg-white/20 text-white"
              >
                <ZoomIn className="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>

        {/* أعلى اليمين: السبورة الذكية المعلقة */}
        <div className="absolute top-4 right-4 z-10 max-w-xs md:max-w-sm bg-black/70 backdrop-blur-md p-3.5 rounded-lg border border-primary/30 text-right space-y-2">
          <div className="flex items-center justify-between border-b border-primary/20 pb-1.5">
            <Badge variant="outline" className="text-[10px] font-mono border-primary/40 text-primary">
              {SLIDES[currentSlide].topic}
            </Badge>
            <span className="text-xs font-mono text-muted-foreground">
              {currentSlide + 1} / {SLIDES.length}
            </span>
          </div>

          <h3 className="font-bold text-xs md:text-sm text-white">
            {SLIDES[currentSlide].title}
          </h3>

          <ul className="space-y-1 text-[11px] text-slate-300">
            {SLIDES[currentSlide].points.map((pt, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <span className="text-primary font-mono">•</span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>

          <div className="flex justify-between items-center pt-2 border-t border-white/10">
            <Button
              variant="outline"
              size="sm"
              disabled={currentSlide === 0}
              onClick={() => setCurrentSlide((s) => s - 1)}
              className="h-6 px-2 text-[10px] bg-black/40 border-white/20"
            >
              <ChevronRight className="h-3 w-3" /> السابق
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={currentSlide === SLIDES.length - 1}
              onClick={() => setCurrentSlide((s) => s + 1)}
              className="h-6 px-2 text-[10px] bg-black/40 border-white/20"
            >
              التالي <ChevronLeft className="h-3 w-3" />
            </Button>
          </div>
        </div>

        {/* أسفل اليمين: زر رفع اليد وزر الجلوس */}
        <div className="absolute bottom-4 right-4 z-10 flex gap-2">
          <Button
            size="sm"
            onClick={toggleHand}
            className={`gap-1.5 font-bold text-xs transition-all ${
              isHandRaised
                ? "bg-amber-500 text-black hover:bg-amber-400 shadow-lg shadow-amber-500/30"
                : "bg-black/70 backdrop-blur-md border border-white/20 hover:bg-black/90 text-white"
            }`}
          >
            <Hand className="h-4 w-4" />
            {isHandRaised ? "أنزل يدك (طلبك مرئي)" : "رفع اليد للمشاركة"}
          </Button>

          <Button
            size="sm"
            onClick={toggleSeat}
            variant="outline"
            className="gap-1.5 text-xs bg-black/70 backdrop-blur-md border border-white/20 text-white hover:bg-white/10"
          >
            <UserCheck className="h-4 w-4 text-primary" />
            {isSeated ? "مغادرة المقعد (E)" : "الجلوس على مقعد (E)"}
          </Button>
        </div>

        {/* أسفل اليسار: أزرار الحركة اللمسية للشاشات ومؤشر WASD */}
        <div className="absolute bottom-4 left-4 z-10 bg-black/60 backdrop-blur-md p-3 rounded-lg border border-white/10 flex flex-col items-center gap-1.5">
          <span className="text-[10px] font-mono text-muted-foreground">التحكم بالشخصية (WASD)</span>
          <div className="grid grid-cols-3 gap-1">
            <div />
            <button
              onMouseDown={() => { controlsRef.current.moveForward = true; setActiveKey("W"); }}
              onMouseUp={() => { controlsRef.current.moveForward = false; setActiveKey(null); }}
              className={`p-1.5 rounded bg-white/10 hover:bg-white/20 text-white flex items-center justify-center ${activeKey === "W" ? "bg-primary text-black" : ""}`}
            >
              <ArrowUp className="h-4 w-4" />
            </button>
            <div />

            <button
              onMouseDown={() => { controlsRef.current.rotateLeft = true; setActiveKey("A"); }}
              onMouseUp={() => { controlsRef.current.rotateLeft = false; setActiveKey(null); }}
              className={`p-1.5 rounded bg-white/10 hover:bg-white/20 text-white flex items-center justify-center ${activeKey === "A" ? "bg-primary text-black" : ""}`}
            >
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onMouseDown={() => { controlsRef.current.moveBackward = true; setActiveKey("S"); }}
              onMouseUp={() => { controlsRef.current.moveBackward = false; setActiveKey(null); }}
              className={`p-1.5 rounded bg-white/10 hover:bg-white/20 text-white flex items-center justify-center ${activeKey === "S" ? "bg-primary text-black" : ""}`}
            >
              <ArrowDown className="h-4 w-4" />
            </button>
            <button
              onMouseDown={() => { controlsRef.current.rotateRight = true; setActiveKey("D"); }}
              onMouseUp={() => { controlsRef.current.rotateRight = false; setActiveKey(null); }}
              className={`p-1.5 rounded bg-white/10 hover:bg-white/20 text-white flex items-center justify-center ${activeKey === "D" ? "bg-primary text-black" : ""}`}
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
