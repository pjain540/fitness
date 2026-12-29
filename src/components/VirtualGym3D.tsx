"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import * as THREE from "three";
import {
  ArrowLeft,
  Dumbbell,
  Flame,
  HeartPulse,
  RotateCcw,
  Sparkles,
  Zap,
  HelpCircle,
  X,
  Sun,
  Moon,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const THEME_EVENT = "ironcore-theme-change";

function subscribeTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

function getThemeSnapshot(): "dark" | "light" {
  return localStorage.getItem("ironcore-theme") === "light" ? "light" : "dark";
}

function getThemeServerSnapshot(): "dark" | "light" {
  return "dark";
}

interface StationInfo {
  id: "squat" | "dumbbell" | "treadmill" | "bag" | "plunge";
  name: string;
  actionLabel: string;
  x: number;
  z: number;
  color: string;
  benefit: string;
}

const STATIONS: StationInfo[] = [
  {
    id: "squat",
    name: "Squat Rack & Barbell",
    actionLabel: "Do Barbell Squats",
    x: -5.5,
    z: -4.2,
    color: "#FF5A1F",
    benefit: "+1 Rep • +6 kcal",
  },
  {
    id: "dumbbell",
    name: "Dumbbell Bench Zone",
    actionLabel: "Do Dumbbell Curls",
    x: 5.5,
    z: -4.2,
    color: "#D99B52",
    benefit: "+1 Rep • +4 kcal",
  },
  {
    id: "treadmill",
    name: "Sprint Treadmill",
    actionLabel: "Start Sprint",
    x: -5.5,
    z: 4.5,
    color: "#38BDF8",
    benefit: "+10m • +8 kcal",
  },
  {
    id: "bag",
    name: "Heavy Punching Bag",
    actionLabel: "Throw Combos",
    x: 5.5,
    z: 4.5,
    color: "#F43F5E",
    benefit: "+1 Combo • +5 kcal",
  },
  {
    id: "plunge",
    name: "4°C Cold Plunge Pod",
    actionLabel: "Recover Stamina",
    x: 0,
    z: -6.5,
    color: "#22D3EE",
    benefit: "Restores 100% Stamina",
  },
];

const OUTFIT_COLORS = [
  { name: "Ember", hex: 0xff5a1f, css: "#FF5A1F" },
  { name: "Gold", hex: 0xd99b52, css: "#D99B52" },
  { name: "Cobalt", hex: 0x3b82f6, css: "#3B82F6" },
  { name: "Emerald", hex: 0x10b981, css: "#10B981" },
];

export default function VirtualGym3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const keysRef = useRef<Record<string, boolean>>({});
  const targetPointRef = useRef<{ x: number; z: number } | null>(null);
  const activeWorkoutRef = useRef<StationInfo["id"] | null>(null);
  const outfitColorRef = useRef<number>(OUTFIT_COLORS[0].hex);
  const themeRef = useRef<"dark" | "light">("dark");

  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot
  );

  useEffect(() => {
    themeRef.current = theme;
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    localStorage.setItem("ironcore-theme", next);
    document.documentElement.setAttribute("data-theme", next);
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  const [nearbyStation, setNearbyStation] = useState<StationInfo | null>(null);
  const [activeWorkout, setActiveWorkout] = useState<StationInfo["id"] | null>(null);
  const [reps, setReps] = useState(0);
  const [calories, setCalories] = useState(0);
  const [stamina, setStamina] = useState(100);
  const [outfitIdx, setOutfitIdx] = useState(0);
  const [showHelp, setShowHelp] = useState(false);
  const [statusMsg, setStatusMsg] = useState("Walk with WASD / Arrows or click a station below.");

  const startOrStopWorkout = (station: StationInfo | null) => {
    if (!station) return;
    if (activeWorkoutRef.current === station.id) {
      activeWorkoutRef.current = null;
      setActiveWorkout(null);
      setStatusMsg(`Finished ${station.name}. Walk to another station!`);
      return;
    }

    activeWorkoutRef.current = station.id;
    setActiveWorkout(station.id);
    if (station.id === "plunge") {
      setStamina(100);
      setStatusMsg("Recovering in 4°C Cold Plunge — Stamina restored to 100%!");
    } else {
      setStatusMsg(`Training at ${station.name}! Press E or click Stop anytime.`);
    }
  };

  const walkToStation = (station: StationInfo) => {
    activeWorkoutRef.current = null;
    setActiveWorkout(null);
    // Stop slightly in front of station
    targetPointRef.current = {
      x: station.x,
      z: station.z + (station.z < 0 ? 1.8 : -1.8),
    };
    setStatusMsg(`Walking to ${station.name}...`);
  };

  const handleOutfitChange = (idx: number) => {
    setOutfitIdx(idx);
    outfitColorRef.current = OUTFIT_COLORS[idx].hex;
  };

  const handleReset = () => {
    activeWorkoutRef.current = null;
    setActiveWorkout(null);
    targetPointRef.current = { x: 0, z: 1.5 };
    setReps(0);
    setCalories(0);
    setStamina(100);
    setStatusMsg("Reset character to center floor.");
  };

  // Workout tick for reps, calories & stamina
  useEffect(() => {
    if (!activeWorkout) return;
    const interval = setInterval(() => {
      if (activeWorkout === "plunge") {
        setStamina((s) => Math.min(100, s + 15));
        return;
      }
      setStamina((s) => {
        if (s <= 5) {
          activeWorkoutRef.current = null;
          setActiveWorkout(null);
          setStatusMsg("Low stamina! Visit the 4°C Cold Plunge Pod to recover.");
          return 0;
        }
        return Math.max(0, s - 4);
      });
      setReps((r) => r + 1);
      const kcalMap: Record<StationInfo["id"], number> = {
        squat: 6,
        dumbbell: 4,
        treadmill: 8,
        bag: 5,
        plunge: 0,
      };
      setCalories((c) => c + kcalMap[activeWorkout]);
    }, 900);

    return () => clearInterval(interval);
  }, [activeWorkout]);

  // Three.js Scene Setup
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x09090b);
    scene.fog = new THREE.Fog(0x09090b, 18, 42);

    const camera = new THREE.PerspectiveCamera(
      52,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Lights
    const ambient = new THREE.AmbientLight(0xffffff, 0.55);
    scene.add(ambient);

    const mainLight = new THREE.DirectionalLight(0xfff1e6, 1.35);
    mainLight.position.set(8, 14, 10);
    mainLight.castShadow = true;
    mainLight.shadow.mapSize.width = 1024;
    mainLight.shadow.mapSize.height = 1024;
    mainLight.shadow.camera.near = 1;
    mainLight.shadow.camera.far = 40;
    mainLight.shadow.camera.left = -14;
    mainLight.shadow.camera.right = 14;
    mainLight.shadow.camera.top = 14;
    mainLight.shadow.camera.bottom = -14;
    scene.add(mainLight);

    const emberLight = new THREE.PointLight(0xff5a1f, 2.5, 18);
    emberLight.position.set(-5.5, 4, -4.2);
    scene.add(emberLight);

    const coolLight = new THREE.PointLight(0x22d3ee, 2.2, 14);
    coolLight.position.set(0, 3.5, -6.5);
    scene.add(coolLight);

    // Gym Floor
    const floorGeo = new THREE.PlaneGeometry(24, 24);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x131318,
      roughness: 0.85,
      metalness: 0.15,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    // Center Turf Strip
    const turfGeo = new THREE.PlaneGeometry(3.2, 15);
    const turfMat = new THREE.MeshStandardMaterial({ color: 0x16241c, roughness: 0.9 });
    const turf = new THREE.Mesh(turfGeo, turfMat);
    turf.rotation.x = -Math.PI / 2;
    turf.position.set(0, 0.015, 2);
    turf.receiveShadow = true;
    scene.add(turf);

    // Perimeter Walls
    const wallMat = new THREE.MeshStandardMaterial({ color: 0x101015, roughness: 0.9 });
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(24, 6, 0.4), wallMat);
    backWall.position.set(0, 3, -12);
    scene.add(backWall);

    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.4, 6, 24), wallMat);
    leftWall.position.set(-12, 3, 0);
    scene.add(leftWall);

    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.4, 6, 24), wallMat);
    rightWall.position.set(12, 3, 0);
    scene.add(rightWall);

    // Glowing Neon Accent Strip on Back Wall
    const neonStrip = new THREE.Mesh(
      new THREE.BoxGeometry(16, 0.12, 0.1),
      new THREE.MeshBasicMaterial({ color: 0xff5a1f })
    );
    neonStrip.position.set(0, 4.4, -11.75);
    scene.add(neonStrip);

    // Helper for metal & dark materials
    const ironMat = new THREE.MeshStandardMaterial({ color: 0x27272f, metalness: 0.7, roughness: 0.35 });
    const plateMat = new THREE.MeshStandardMaterial({ color: 0x18181b, metalness: 0.4, roughness: 0.5 });
    const emberMat = new THREE.MeshStandardMaterial({
      color: 0xff5a1f,
      emissive: 0xff5a1f,
      emissiveIntensity: 0.35,
    });

    // 1. Squat Rack (-5.5, -4.2)
    const rackGroup = new THREE.Group();
    rackGroup.position.set(-5.5, 0, -4.2);
    [-1.1, 1.1].forEach((px) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.7, 0.14), ironMat);
      post.position.set(px, 1.35, 0);
      post.castShadow = true;
      rackGroup.add(post);
    });
    const topBar = new THREE.Mesh(new THREE.BoxGeometry(2.34, 0.12, 0.12), ironMat);
    topBar.position.set(0, 2.65, 0);
    rackGroup.add(topBar);
    const barbell = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.8, 12), ironMat);
    barbell.rotation.z = Math.PI / 2;
    barbell.position.set(0, 1.35, 0.25);
    rackGroup.add(barbell);
    [-1.25, 1.25].forEach((px) => {
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.08, 20), emberMat);
      plate.rotation.z = Math.PI / 2;
      plate.position.set(px, 1.35, 0.25);
      rackGroup.add(plate);
    });
    scene.add(rackGroup);

    // 2. Dumbbell Bench & Rack (5.5, -4.2)
    const dbGroup = new THREE.Group();
    dbGroup.position.set(5.5, 0, -4.2);
    const benchPad = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.14, 1.5), plateMat);
    benchPad.position.set(0, 0.52, 0.5);
    benchPad.castShadow = true;
    dbGroup.add(benchPad);
    const benchLeg1 = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.5, 0.12), ironMat);
    benchLeg1.position.set(0, 0.25, 0);
    const benchLeg2 = benchLeg1.clone();
    benchLeg2.position.set(0, 0.25, 1.0);
    dbGroup.add(benchLeg1, benchLeg2);
    const dbRack = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.8, 0.5), ironMat);
    dbRack.position.set(0, 0.4, -0.8);
    dbRack.castShadow = true;
    dbGroup.add(dbRack);
    [-0.7, 0, 0.7].forEach((dx) => {
      const db = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.4, 12), emberMat);
      db.rotation.z = Math.PI / 2;
      db.position.set(dx, 0.88, -0.8);
      dbGroup.add(db);
    });
    scene.add(dbGroup);

    // 3. Sprint Treadmill (-5.5, 4.5)
    const tmGroup = new THREE.Group();
    tmGroup.position.set(-5.5, 0, 4.5);
    const tmDeck = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.2, 2.2), plateMat);
    tmDeck.position.set(0, 0.1, 0);
    tmDeck.castShadow = true;
    tmGroup.add(tmDeck);
    const tmBelt = new THREE.Mesh(
      new THREE.BoxGeometry(0.86, 0.04, 1.9),
      new THREE.MeshStandardMaterial({ color: 0x09090b })
    );
    tmBelt.position.set(0, 0.21, 0);
    tmGroup.add(tmBelt);
    const tmConsole = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.35, 0.18), ironMat);
    tmConsole.position.set(0, 0.75, -0.95);
    tmGroup.add(tmConsole);
    const tmScreen = new THREE.Mesh(
      new THREE.BoxGeometry(0.7, 0.35, 0.05),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
    );
    tmScreen.position.set(0, 1.25, -0.85);
    tmGroup.add(tmScreen);
    scene.add(tmGroup);

    // 4. Heavy Punching Bag (5.5, 4.5)
    const bagGroup = new THREE.Group();
    bagGroup.position.set(5.5, 0, 4.5);
    const bagFrame = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.8, 0.16), ironMat);
    bagFrame.position.set(0, 1.4, -0.8);
    bagGroup.add(bagFrame);
    const bagArm = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 1.0), ironMat);
    bagArm.position.set(0, 2.75, -0.35);
    bagGroup.add(bagArm);
    const bagPivot = new THREE.Group();
    bagPivot.position.set(0, 2.65, 0);
    const heavyBag = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.28, 1.35, 18),
      new THREE.MeshStandardMaterial({ color: 0xe11d48, roughness: 0.45 })
    );
    heavyBag.position.set(0, -1.0, 0);
    heavyBag.castShadow = true;
    bagPivot.add(heavyBag);
    bagGroup.add(bagPivot);
    scene.add(bagGroup);

    // 5. Cold Plunge Pod (0, -6.5)
    const plungeGroup = new THREE.Group();
    plungeGroup.position.set(0, 0, -6.5);
    const tubOuter = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.0, 0.8, 24), plateMat);
    tubOuter.position.set(0, 0.4, 0);
    tubOuter.castShadow = true;
    plungeGroup.add(tubOuter);
    const water = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 0.95, 0.08, 24),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee })
    );
    water.position.set(0, 0.78, 0);
    plungeGroup.add(water);
    scene.add(plungeGroup);

    // Station Floor Rings
    STATIONS.forEach((st) => {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(1.35, 1.48, 32),
        new THREE.MeshBasicMaterial({
          color: st.color,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.55,
        })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(st.x, 0.02, st.z);
      scene.add(ring);
    });

    // Articulated 3D Athlete Character
    const charGroup = new THREE.Group();
    charGroup.position.set(0, 0, 1.5);

    const skinMat = new THREE.MeshStandardMaterial({ color: 0xd99b72, roughness: 0.6 });
    const jerseyMat = new THREE.MeshStandardMaterial({
      color: outfitColorRef.current,
      roughness: 0.5,
    });
    const shortsMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.7 });

    const bodyPivot = new THREE.Group();
    charGroup.add(bodyPivot);

    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.78, 0.34), jerseyMat);
    torso.position.set(0, 1.18, 0);
    torso.castShadow = true;
    bodyPivot.add(torso);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 18, 18), skinMat);
    head.position.set(0, 1.78, 0);
    head.castShadow = true;
    bodyPivot.add(head);

    const leftArmPivot = new THREE.Group();
    leftArmPivot.position.set(-0.42, 1.48, 0);
    const leftArm = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.66, 0.18), skinMat);
    leftArm.position.set(0, -0.3, 0);
    leftArm.castShadow = true;
    leftArmPivot.add(leftArm);
    bodyPivot.add(leftArmPivot);

    const rightArmPivot = new THREE.Group();
    rightArmPivot.position.set(0.42, 1.48, 0);
    const rightArm = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.66, 0.18), skinMat);
    rightArm.position.set(0, -0.3, 0);
    rightArm.castShadow = true;
    rightArmPivot.add(rightArm);
    bodyPivot.add(rightArmPivot);

    const leftLegPivot = new THREE.Group();
    leftLegPivot.position.set(-0.17, 0.78, 0);
    const leftLeg = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.76, 0.22), shortsMat);
    leftLeg.position.set(0, -0.38, 0);
    leftLeg.castShadow = true;
    leftLegPivot.add(leftLeg);
    bodyPivot.add(leftLegPivot);

    const rightLegPivot = new THREE.Group();
    rightLegPivot.position.set(0.17, 0.78, 0);
    const rightLeg = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.76, 0.22), shortsMat);
    rightLeg.position.set(0, -0.38, 0);
    rightLeg.castShadow = true;
    rightLegPivot.add(rightLeg);
    bodyPivot.add(rightLegPivot);

    scene.add(charGroup);

    // Camera orbit controls (drag + wheel)
    let camYaw = 0;
    let camDist = 9.5;
    let isDragging = false;
    let prevX = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      camYaw -= (e.clientX - prevX) * 0.006;
      prevX = e.clientX;
    };
    const onPointerUp = () => {
      isDragging = false;
    };
    const onWheel = (e: WheelEvent) => {
      camDist = Math.max(5.5, Math.min(15, camDist + e.deltaY * 0.005));
    };

    const domEl = renderer.domElement;
    domEl.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    domEl.addEventListener("wheel", onWheel, { passive: true });

    // Keyboard Listeners
    const onKeyDown = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      keysRef.current[k] = true;
      if (k === "e") {
        // Find nearby station and trigger
        const pos = charGroup.position;
        const found = STATIONS.find(
          (st) => Math.hypot(pos.x - st.x, pos.z - st.z) < 2.6
        );
        if (found) startOrStopWorkout(found);
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.key.toLowerCase()] = false;
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener("resize", onResize);

    // Animation Loop
    let frameId = 0;
    let t = 0;
    let lastNearbyId: string | null = null;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      t += 0.04;

      // Sync jersey color & theme
      jerseyMat.color.setHex(outfitColorRef.current);
      const isLight = themeRef.current === "light";
      const targetBg = isLight ? 0xf4f1ea : 0x09090b;
      (scene.background as THREE.Color).setHex(targetBg);
      if (scene.fog instanceof THREE.Fog) scene.fog.color.setHex(targetBg);
      floorMat.color.setHex(isLight ? 0xe5e1d8 : 0x131318);
      wallMat.color.setHex(isLight ? 0xdad5ca : 0x101015);
      ambient.intensity = isLight ? 0.95 : 0.55;

      const keys = keysRef.current;
      let moveX = 0;
      let moveZ = 0;

      if (keys["w"] || keys["arrowup"]) moveZ -= 1;
      if (keys["s"] || keys["arrowdown"]) moveZ += 1;
      if (keys["a"] || keys["arrowleft"]) moveX -= 1;
      if (keys["d"] || keys["arrowright"]) moveX += 1;

      if (moveX !== 0 || moveZ !== 0) {
        targetPointRef.current = null;
        if (activeWorkoutRef.current) {
          activeWorkoutRef.current = null;
          setActiveWorkout(null);
        }
      } else if (targetPointRef.current) {
        const dx = targetPointRef.current.x - charGroup.position.x;
        const dz = targetPointRef.current.z - charGroup.position.z;
        const dist = Math.hypot(dx, dz);
        if (dist > 0.15) {
          moveX = dx / dist;
          moveZ = dz / dist;
        } else {
          targetPointRef.current = null;
        }
      }

      const speed = 0.095;
      const isMoving = Math.abs(moveX) > 0.01 || Math.abs(moveZ) > 0.01;

      if (isMoving) {
        const len = Math.hypot(moveX, moveZ) || 1;
        const nx = moveX / len;
        const nz = moveZ / len;
        charGroup.position.x = Math.max(-10.5, Math.min(10.5, charGroup.position.x + nx * speed));
        charGroup.position.z = Math.max(-10.5, Math.min(10.5, charGroup.position.z + nz * speed));

        const targetAngle = Math.atan2(nx, nz);
        charGroup.rotation.y = targetAngle;

        // Walking limb swing
        const swing = Math.sin(t * 2.5) * 0.65;
        leftLegPivot.rotation.x = swing;
        rightLegPivot.rotation.x = -swing;
        leftArmPivot.rotation.x = -swing * 0.8;
        rightArmPivot.rotation.x = swing * 0.8;
        bodyPivot.position.y = Math.abs(Math.sin(t * 2.5)) * 0.05;
      } else if (activeWorkoutRef.current) {
        const mode = activeWorkoutRef.current;
        if (mode === "squat") {
          const sq = (Math.sin(t * 1.6) + 1) * 0.18;
          bodyPivot.position.y = -sq;
          leftArmPivot.rotation.x = -1.2;
          rightArmPivot.rotation.x = -1.2;
          leftLegPivot.rotation.x = sq * 1.3;
          rightLegPivot.rotation.x = sq * 1.3;
        } else if (mode === "dumbbell") {
          bodyPivot.position.y = 0;
          leftArmPivot.rotation.x = -0.7 - Math.sin(t * 2.4) * 0.65;
          rightArmPivot.rotation.x = -0.7 + Math.sin(t * 2.4) * 0.65;
          leftLegPivot.rotation.x = 0;
          rightLegPivot.rotation.x = 0;
        } else if (mode === "treadmill") {
          const run = Math.sin(t * 4.5) * 0.85;
          leftLegPivot.rotation.x = run;
          rightLegPivot.rotation.x = -run;
          leftArmPivot.rotation.x = -run * 0.9;
          rightArmPivot.rotation.x = run * 0.9;
          bodyPivot.position.y = Math.abs(Math.sin(t * 4.5)) * 0.08;
        } else if (mode === "bag") {
          bodyPivot.position.y = 0;
          leftArmPivot.rotation.x = -1.3 + Math.sin(t * 3.8) * 0.55;
          rightArmPivot.rotation.x = -1.3 - Math.sin(t * 3.8) * 0.55;
          bagPivot.rotation.x = Math.sin(t * 3.8) * 0.18;
        } else if (mode === "plunge") {
          bodyPivot.position.y = -0.25 + Math.sin(t * 0.8) * 0.03;
          leftArmPivot.rotation.x = -0.3;
          rightArmPivot.rotation.x = -0.3;
        }
      } else {
        // Idle breathing
        leftLegPivot.rotation.x *= 0.85;
        rightLegPivot.rotation.x *= 0.85;
        leftArmPivot.rotation.x *= 0.85;
        rightArmPivot.rotation.x *= 0.85;
        bodyPivot.position.y = Math.sin(t * 0.9) * 0.02;
        bagPivot.rotation.x *= 0.92;
      }

      // Check nearby station
      const found =
        STATIONS.find(
          (st) => Math.hypot(charGroup.position.x - st.x, charGroup.position.z - st.z) < 2.6
        ) || null;
      if ((found?.id || null) !== lastNearbyId) {
        lastNearbyId = found?.id || null;
        setNearbyStation(found);
      }

      // Third-person follow camera
      const desiredX = charGroup.position.x + Math.sin(camYaw) * camDist;
      const desiredZ = charGroup.position.z + Math.cos(camYaw) * camDist;
      camera.position.x += (desiredX - camera.position.x) * 0.08;
      camera.position.z += (desiredZ - camera.position.z) * 0.08;
      camera.position.y += (5.2 - camera.position.y) * 0.08;
      camera.lookAt(charGroup.position.x, 1.2, charGroup.position.z);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      domEl.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      domEl.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
    };
  }, []);

  const setVirtualKey = (key: string, pressed: boolean) => {
    keysRef.current[key] = pressed;
  };

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#09090B] text-[#F4EFE6]">
      {/* 3D Canvas */}
      <div ref={mountRef} className="h-full w-full cursor-grab active:cursor-grabbing" />

      {/* Top HUD Bar */}
      <div className="pointer-events-none absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-3">
        <div className="pointer-events-auto flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#121216]/90 px-4 py-2 text-xs font-semibold text-[#F4EFE6] backdrop-blur-md transition hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <div className="hidden sm:flex items-center gap-2 rounded-full border border-white/10 bg-[#121216]/85 px-3.5 py-2 backdrop-blur-md">
            <Dumbbell className="h-4 w-4 text-[#FF5A1F]" />
            <span className="font-display text-xs font-bold tracking-wide">
              IRONCORE 3D GYM PLAYGROUND
            </span>
          </div>
        </div>

        {/* Live Stats HUD */}
        <div className="pointer-events-auto flex items-center gap-2 sm:gap-3 rounded-2xl border border-white/15 bg-[#121216]/90 px-4 py-2.5 backdrop-blur-md">
          <div className="flex items-center gap-1.5 font-mono text-xs">
            <Zap className="h-3.5 w-3.5 text-[#FF5A1F]" />
            <span className="text-[#A1A1AA]">REPS:</span>
            <span className="font-bold text-[#F4EFE6]">{reps}</span>
          </div>
          <span className="text-white/15">|</span>
          <div className="flex items-center gap-1.5 font-mono text-xs">
            <Flame className="h-3.5 w-3.5 text-[#D99B52]" />
            <span className="text-[#A1A1AA]">KCAL:</span>
            <span className="font-bold text-[#F4EFE6]">{calories}</span>
          </div>
          <span className="text-white/15">|</span>
          <div className="flex items-center gap-2 font-mono text-xs">
            <HeartPulse className="h-3.5 w-3.5 text-emerald-400" />
            <span className="hidden sm:inline text-[#A1A1AA]">STAMINA:</span>
            <div className="h-2 w-16 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-emerald-400 transition-all duration-300"
                style={{ width: `${stamina}%` }}
              />
            </div>
          </div>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark and light theme"
            className="ml-1 rounded-full border border-white/15 p-1.5 text-[#F4EFE6] transition hover:border-[#FF5A1F] hover:text-[#FF5A1F] cursor-pointer"
          >
            {theme === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => setShowHelp((prev) => !prev)}
            aria-label="How to play"
            className="ml-1 inline-flex items-center gap-1 rounded-full border border-white/15 px-2.5 py-1 font-mono text-[11px] text-[#D99B52] transition hover:border-[#FF5A1F] hover:text-[#FF5A1F] cursor-pointer"
          >
            <HelpCircle className="h-3.5 w-3.5" />
            <span>Help</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset playground"
            className="rounded-full border border-white/15 p-1.5 text-[#A1A1AA] transition hover:text-[#F4EFE6] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Help Modal Overlay */}
      {showHelp && (
        <div className="pointer-events-auto absolute inset-0 z-30 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-md rounded-3xl border border-white/15 bg-[#121216] p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setShowHelp(false)}
              aria-label="Close help"
              className="absolute right-4 top-4 rounded-full border border-white/10 p-1.5 text-[#A1A1AA] hover:text-[#F4EFE6] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#FF5A1F]">
              <HelpCircle className="h-4 w-4" />
              <span>HOW TO PLAY</span>
            </div>
            <h3 className="mt-2 font-display text-xl font-bold text-[#F4EFE6]">
              3D Virtual Gym Controls
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#D4D4D8]">
              <li>
                <strong className="text-[#F4EFE6]">1. Move Athlete:</strong> Use{" "}
                <span className="font-mono text-[#FF8A5B]">W A S D</span> or{" "}
                <span className="font-mono text-[#FF8A5B]">Arrow Keys</span>, or use the
                bottom-right D-Pad.
              </li>
              <li>
                <strong className="text-[#F4EFE6]">2. Use Equipment:</strong> Walk onto any
                glowing station ring (or click a station on the left) and press{" "}
                <span className="font-mono text-[#FF8A5B]">E</span> or tap the orange button.
              </li>
              <li>
                <strong className="text-[#F4EFE6]">3. Camera:</strong> Drag with your mouse to
                orbit around your athlete, and scroll to zoom in/out.
              </li>
            </ul>
            <button
              type="button"
              onClick={() => setShowHelp(false)}
              className="mt-6 w-full rounded-full bg-[#FF5A1F] py-2.5 text-sm font-bold text-white cursor-pointer"
            >
              Got It, Let&apos;s Train
            </button>
          </div>
        </div>
      )}

      {/* Left Panel: Instructions, Outfit & Station Quick-Walk */}
      <div className="pointer-events-auto absolute left-4 top-20 z-20 hidden w-64 flex-col gap-3 rounded-2xl border border-white/15 bg-[#121216]/85 p-4 backdrop-blur-md lg:flex">
        <div className="rounded-xl border border-white/10 bg-[#09090B]/70 p-3 space-y-1.5">
          <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#FF5A1F]">
            <HelpCircle className="h-3.5 w-3.5" />
            <span>HOW TO PLAY</span>
          </div>
          <div className="space-y-1 text-[11px] leading-snug text-[#D4D4D8]">
            <div>
              <strong className="text-[#F4EFE6]">Move:</strong> WASD / Arrows or D-Pad
            </div>
            <div>
              <strong className="text-[#F4EFE6]">Workout:</strong> Press{" "}
              <span className="font-mono text-[#FF8A5B]">E</span> near a station
            </div>
            <div>
              <strong className="text-[#F4EFE6]">Camera:</strong> Drag to orbit • Scroll zoom
            </div>
          </div>
        </div>
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-[#A1A1AA] mb-2">
            ATHLETE JERSEY
          </div>
          <div className="flex items-center gap-2">
            {OUTFIT_COLORS.map((c, idx) => (
              <button
                key={c.name}
                type="button"
                onClick={() => handleOutfitChange(idx)}
                aria-label={`Select ${c.name} jersey`}
                className={`h-6 w-6 rounded-full border-2 transition cursor-pointer ${
                  outfitIdx === idx ? "border-white scale-110" : "border-transparent opacity-70"
                }`}
                style={{ backgroundColor: c.css }}
              />
            ))}
          </div>
        </div>

        <div className="border-t border-white/10 pt-3">
          <div className="font-mono text-[10px] uppercase tracking-widest text-[#D99B52] mb-2">
            CLICK TO WALK TO STATION
          </div>
          <div className="space-y-1.5">
            {STATIONS.map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => walkToStation(st)}
                className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition cursor-pointer ${
                  nearbyStation?.id === st.id
                    ? "border-[#FF5A1F] bg-[#FF5A1F]/15 text-[#F4EFE6]"
                    : "border-white/10 bg-[#09090B]/60 text-[#D4D4D8] hover:border-white/25"
                }`}
              >
                <span className="font-medium truncate">{st.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Center: Status + Nearby Station Action Prompt */}
      <div className="pointer-events-none absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-3 w-full max-w-md px-4">
        {nearbyStation && (
          <button
            type="button"
            onClick={() => startOrStopWorkout(nearbyStation)}
            className="pointer-events-auto inline-flex items-center gap-2.5 rounded-full bg-[#FF5A1F] px-6 py-3 text-sm font-bold text-white shadow-[0_0_30px_rgba(255,90,31,0.55)] transition hover:bg-[#ff6d38] cursor-pointer"
          >
            <Sparkles className="h-4 w-4" />
            <span>
              {activeWorkout === nearbyStation.id
                ? `Stop ${nearbyStation.name}`
                : `${nearbyStation.actionLabel} (Press E)`}
            </span>
            <span className="rounded-full bg-black/25 px-2 py-0.5 font-mono text-[10px]">
              {nearbyStation.benefit}
            </span>
          </button>
        )}

        <div className="rounded-full border border-white/15 bg-[#121216]/85 px-4 py-1.5 text-center font-mono text-[11px] text-[#D4D4D8] backdrop-blur-md">
          {statusMsg} • Drag to orbit
        </div>
      </div>

      {/* Bottom Right: On-Screen D-Pad for Touch / Mouse */}
      <div className="pointer-events-auto absolute bottom-5 right-5 z-20 grid grid-cols-3 gap-1.5 rounded-2xl border border-white/15 bg-[#121216]/80 p-2 backdrop-blur-md">
        <div />
        <button
          type="button"
          onPointerDown={() => setVirtualKey("w", true)}
          onPointerUp={() => setVirtualKey("w", false)}
          onPointerLeave={() => setVirtualKey("w", false)}
          aria-label="Move forward"
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#F4EFE6] active:bg-[#FF5A1F] cursor-pointer"
        >
          <ChevronUp className="h-5 w-5" />
        </button>
        <div />
        <button
          type="button"
          onPointerDown={() => setVirtualKey("a", true)}
          onPointerUp={() => setVirtualKey("a", false)}
          onPointerLeave={() => setVirtualKey("a", false)}
          aria-label="Move left"
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#F4EFE6] active:bg-[#FF5A1F] cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onPointerDown={() => setVirtualKey("s", true)}
          onPointerUp={() => setVirtualKey("s", false)}
          onPointerLeave={() => setVirtualKey("s", false)}
          aria-label="Move backward"
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#F4EFE6] active:bg-[#FF5A1F] cursor-pointer"
        >
          <ChevronDown className="h-5 w-5" />
        </button>
        <button
          type="button"
          onPointerDown={() => setVirtualKey("d", true)}
          onPointerUp={() => setVirtualKey("d", false)}
          onPointerLeave={() => setVirtualKey("d", false)}
          aria-label="Move right"
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#F4EFE6] active:bg-[#FF5A1F] cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
