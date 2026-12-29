"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { archScale, tracks, type TrackKey } from "./hero-intro-tracks";

/**
 * The page-load sequence, following the reference video frame by frame. Every
 * element shares one 4 second clock, and times are written as frames of the video.
 *
 * The dancer, her record and the welcome card she folds into are the video's own
 * footage: a clip whose left half is colour and right half is the alpha mask,
 * drawn through a tiny WebGL shader. Everything else is the hero's own art, moved
 * along paths tracked from the video, so it lands exactly where it will stay.
 */
const FPS = 30;
const DURATION = 4;
const CLIP = "/images/hero/intro/dancer.mp4";
const DARK_LENSES = "/images/hero/intro/dark-lenses.webp";
/** Keep the page in step with the footage when they drift further apart than this. */
const MAX_DRIFT = 0.03;

const SOFT = "cubic-bezier(0.22, 1, 0.36, 1)";

/** The video frame in design pixels from the centre of the record. */
const VIDEO = { left: -468.5, right: 468.5, top: -208.4, bottom: 257.7 };
/** Width of an arch image in the same units. */
const ARCH_WIDTH = 267.4;
/** Where the girl's lenses sit, from the centre of her PNG, in parts of its width. */
const LENSES = { x: 0.15, y: -0.32 };

type TrackName = keyof typeof tracks;
type Pose = { x: number; y: number; width: number; tilt: number };

/** Reads a track at any frame, holding its ends. */
function sample(name: TrackName, frame: number): Pose {
  const keys: TrackKey[] = tracks[name];
  const next = keys.findIndex((key) => key[0] >= frame);
  const b = keys[next < 0 ? keys.length - 1 : next]!;
  const a = keys[Math.max(next < 0 ? keys.length - 1 : next - 1, 0)]!;
  const t = b[0] === a[0] ? 1 : Math.min(Math.max((frame - a[0]) / (b[0] - a[0]), 0), 1);
  const mix = (index: 1 | 2 | 3 | 4) => a[index] + (b[index] - a[index]) * t;
  return { x: mix(1), y: mix(2), width: mix(3), tilt: mix(4) };
}

const ease = (from: number, to: number, value: number) => {
  const t = Math.min(Math.max((value - from) / (to - from), 0), 1);
  return t * t * (3 - 2 * t);
};

/** Positions are in design pixels, measured from the centre of the record. */
const stagePx = (value: number) => `calc(var(--s) * ${value})`;
const stageBox = (left: number, top: number, width: number, height: number) => ({
  left: stagePx(left),
  top: stagePx(top),
  width: stagePx(width),
  height: stagePx(height),
});

const stageClass =
  "pointer-events-none absolute top-[54%] left-1/2 h-0 w-0 [--s:min(100vw/480,100svh/820)] wide:top-[45.1%] wide:[--s:var(--center-u)]";

/** A moment in the sequence: the video frame, and how things look then. */
type Step = [frame: number, look: Keyframe, easing?: string];

const VERTEX = `
attribute vec2 p;
varying vec2 uv;
void main() {
  uv = vec2(p.x * 0.5 + 0.5, 0.5 - p.y * 0.5);
  gl_Position = vec4(p, 0.0, 1.0);
}`;
// Colour from the left half, alpha from the right half, premultiplied.
const FRAGMENT = `
precision mediump float;
uniform sampler2D clip;
varying vec2 uv;
void main() {
  vec3 colour = texture2D(clip, vec2(uv.x * 0.5, uv.y)).rgb;
  float alpha = texture2D(clip, vec2(0.5 + uv.x * 0.5, uv.y)).g;
  gl_FragColor = vec4(colour * alpha, alpha);
}`;

/** Draws the stacked-alpha clip onto the canvas. Returns null without WebGL. */
function clipRenderer(canvas: HTMLCanvasElement, video: HTMLVideoElement) {
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false });
  if (!gl) return null;
  const shader = (type: number, source: string) => {
    const created = gl.createShader(type)!;
    gl.shaderSource(created, source);
    gl.compileShader(created);
    return created;
  };
  const program = gl.createProgram()!;
  gl.attachShader(program, shader(gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, shader(gl.FRAGMENT_SHADER, FRAGMENT));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  return () => {
    // Match the canvas to its box, at up to 2x pixel density.
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.round(canvas.clientWidth * ratio);
    const height = Math.round(canvas.clientHeight * ratio);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    gl.viewport(0, 0, width, height);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, video);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
}

export function HeroIntro() {
  const originRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const origin = originRef.current;
    const canvas = canvasRef.current;
    const video = videoRef.current;
    const section = origin?.closest("section");
    if (!origin || !canvas || !video || !section) return;

    const finishNow = () => {
      section.dataset.intro = "done";
      setDone(true);
    };
    // The fixed menu must be available immediately on direct links below the hero.
    const target = document.querySelector(":target");
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      (target && !section.contains(target))
    ) {
      finishNow();
      return;
    }
    const draw = clipRenderer(canvas, video);
    if (!draw) {
      finishNow();
      return;
    }

    let cancelled = false;
    let frameRequest = 0;
    const animations: Animation[] = [];
    const clones: Element[] = [];
    const lifted: HTMLElement[] = [];
    const skipEvents = ["resize"] as const;
    const skip = () => {
      video.pause();
      animations.forEach((animation) => animation.finish());
    };

    const play = (element: Element | null | undefined, steps: Step[]) => {
      if (!element) return;
      const frames = steps.map(([frame, look, easing]) => ({
        ...look,
        offset: Math.min(frame / FPS / DURATION, 1),
        easing: easing ?? "linear",
      }));
      // A path must cover the whole clock: hold its first and last looks.
      const first = frames[0];
      const last = frames[frames.length - 1];
      if (first && first.offset > 0) frames.unshift({ ...first, offset: 0 });
      if (last && last.offset < 1) frames.push({ ...last, offset: 1 });
      animations.push(element.animate(frames, { duration: DURATION * 1000, fill: "both" }));
    };

    /** Raises an element above its neighbours for the length of the intro. */
    const lift = (element: HTMLElement | null | undefined, zIndex: number) => {
      if (!element) return;
      element.style.zIndex = String(zIndex);
      lifted.push(element);
    };

    const cleanUp = () => {
      cancelAnimationFrame(frameRequest);
      animations.forEach((animation) => animation.cancel());
      clones.forEach((clone) => clone.remove());
      lifted.forEach((element) => (element.style.zIndex = ""));
      skipEvents.forEach((type) => window.removeEventListener(type, skip));
    };

    /** Draws each new frame of the clip and keeps the page on the clip's clock. */
    const followClip = () => {
      const onFrame = (time: number) => {
        if (cancelled) return;
        draw();
        const lead = animations[0];
        if (lead && !video.paused && !video.ended && lead.playState === "running") {
          const page = (lead.currentTime as number) / 1000;
          if (Math.abs(page - time) > MAX_DRIFT) {
            animations.forEach((animation) => (animation.currentTime = time * 1000));
          }
        }
      };
      if (typeof video.requestVideoFrameCallback === "function") {
        const next = () =>
          video.requestVideoFrameCallback((_, meta) => {
            onFrame(meta.mediaTime);
            if (!video.ended && !video.paused) next();
          });
        next();
      } else {
        const tick = () => {
          onFrame(video.currentTime);
          if (!video.ended && !video.paused) frameRequest = requestAnimationFrame(tick);
        };
        frameRequest = requestAnimationFrame(tick);
      }
    };

    const choreograph = () => {
      const find = (name: string) => section.querySelector<HTMLElement>(`[data-art="${name}"]`);
      const layer = (name: string) => section.querySelector<HTMLElement>(`[data-layer="${name}"]`);

      /* Three rulers turn tracked positions into pixels: the stage around the record
         and the two top corners. On wide screens they agree; on phones they part. */
      const stageBounds = origin.getBoundingClientRect();
      const stage = { x: stageBounds.left, y: stageBounds.top, unit: stageBounds.width / 100 || 1 };
      const corner = (name: string, side: "left" | "right") => {
        const box = layer(name)?.getBoundingClientRect();
        if (!box) return stage;
        const unit = box.width / ARCH_WIDTH;
        return { x: box[side] - VIDEO[side] * unit, y: box.top - VIDEO.top * unit, unit };
      };
      const cornerLeft = corner("arch-left", "left");
      const cornerRight = corner("arch-right", "right");

      const boxOf = (element: HTMLElement): Pose => {
        const box = element.getBoundingClientRect();
        return {
          x: box.left + box.width / 2,
          y: box.top + box.height / 2,
          width: element.offsetWidth,
          tilt: parseFloat(element.style.rotate) || 0,
        };
      };

      type Path = (frame: number) => Pose;
      /** A path fixed to one of the rulers. */
      const pinned = (name: TrackName, ruler: typeof stage): Path => (frame) => {
        const at = sample(name, frame);
        return { x: ruler.x + at.x * ruler.unit, y: ruler.y + at.y * ruler.unit, width: at.width * ruler.unit, tilt: at.tilt };
      };
      /** A path that ends at the element's own place in the finished hero. */
      const homing = (name: TrackName, element: HTMLElement): Path => {
        const home = boxOf(element);
        const end = sample(name, Infinity);
        return (frame) => {
          const at = sample(name, frame);
          return {
            x: home.x + (at.x - end.x) * stage.unit,
            y: home.y + (at.y - end.y) * stage.unit,
            width: (home.width * at.width) / end.width,
            tilt: home.tilt + at.tilt - end.tilt,
          };
        };
      };
      /** Follows one path, then changes over to another between two frames. */
      const handOver = (from: Path, to: Path, [start, finish]: [number, number]): Path => (frame) => {
        const a = from(frame);
        const b = to(frame);
        const t = ease(start, finish, frame);
        const mix = (key: keyof Pose) => a[key] + (b[key] - a[key]) * t;
        return { x: mix("x"), y: mix("y"), width: mix("width"), tilt: mix("tilt") };
      };

      type Showing = { from: number; to?: number; fade?: number; extra?: (frame: number) => Keyframe };
      /** Moves an element along a path, one key per video frame. */
      const follow = (element: HTMLElement | null, path: Path, { from, to = Infinity, fade = 3, extra }: Showing) => {
        if (!element) return;
        const base = boxOf(element);
        const last = Math.min(to + 1, DURATION * FPS);
        const steps: Step[] = [];
        for (let frame = from; frame <= last; frame++) {
          const at = path(frame);
          steps.push([
            frame,
            {
              opacity: frame > to ? 0 : fade ? Math.min((frame - from) / fade, 1) : 1,
              translate: `${(at.x - base.x).toFixed(2)}px ${(at.y - base.y).toFixed(2)}px`,
              rotate: `${at.tilt.toFixed(2)}deg`,
              scale: (at.width / base.width).toFixed(4),
              ...extra?.(frame),
            },
          ]);
        }
        play(element, steps);
      };
      const firstFrame = (name: TrackName) => tracks[name][0]?.[0] ?? 0;

      // The centre row plays in front of the title until the card has settled.
      lift(find("swagat")?.parentElement, 5);

      // The footage hands over to the real card once its picture matches.
      play(layer("dancer"), [
        [0, { opacity: 1 }],
        [107, { opacity: 1 }],
        [108.5, { opacity: 0 }],
      ]);

      // The lights come up on the backdrop.
      play(layer("dusk"), [
        [0, { opacity: 0.4 }],
        [26, { opacity: 0 }],
      ]);

      // The arches grow out of the corners, then fade behind the finished art.
      for (const name of ["arch-left", "arch-right"]) {
        play(
          layer(name),
          archScale.map(([frame, scale]) => [frame, { scale: String(scale), opacity: 1 - ease(94, 104, frame) }]),
        );
      }

      // Art that slides in and keeps to its own side of the screen.
      for (const name of ["chakra", "cd-women", "desi", "hand-fan"] as const) {
        const element = find(name);
        if (element) follow(element, homing(name, element), { from: firstFrame(name) });
      }

      // The cast around the record: on the stage first, then off to their places.
      const cast: [TrackName, [number, number]][] = [
        ["auto", [60, 76]],
        ["truck", [82, 106]],
        ["we-desi", [60, 100]],
        ["music-player", [82, 104]],
      ];
      for (const [name, leave] of cast) {
        const element = find(name);
        if (element) follow(element, handOver(pinned(name, stage), homing(name, element), leave), { from: firstFrame(name) });
      }
      lift(find("truck"), 1);
      lift(find("auto"), 1);

      // The hands start behind everything, in the corners, and drop into the front row.
      const hands = [
        ["2-finger", "hand-left", cornerLeft, 88, 100],
        ["hand-woman", "hand-right", cornerRight, 105, 105],
      ] as const;
      for (const [name, copy, ruler, swap, arrive] of hands) {
        const element = find(name);
        if (!element) continue;
        const path = handOver(pinned(name, ruler), homing(name, element), [80, arrive]);
        follow(layer(copy), path, { from: 0, to: swap, fade: 0 });
        follow(element, path, { from: swap, fade: 1 });
      }

      for (const name of ["lotus-left", "lotus-right"] as const) {
        follow(layer(name), pinned(name, stage), {
          from: firstFrame(name),
          extra: (frame) => (frame > 98 ? { opacity: 1 - ease(98, 106, frame) } : {}),
        });
      }

      // Sunglasses: thrown to the dancer, worn, then thrown on to the girl, whose
      // dark lenses turn colourful when they land.
      follow(layer("sunglasses"), pinned("sunglasses", cornerLeft), { from: 0, to: 24, fade: 0 });
      const girl = find("cool-girl");
      if (girl) {
        // Measured before she starts to move.
        const path = homing("cool-girl", girl);
        follow(girl, path, { from: firstFrame("cool-girl") });
        const lenses = (frame: number) => {
          const at = path(frame);
          return { ...at, x: at.x + LENSES.x * at.width, y: at.y + LENSES.y * at.width };
        };
        const throwBack = pinned("sunglasses-back", stage);
        const landing: Path = (frame) => {
          const target = lenses(frame);
          return { ...throwBack(frame), x: target.x, y: target.y };
        };
        follow(layer("sunglasses-back"), handOver(throwBack, landing, [51, 54]), { from: 46, to: 54, fade: 1 });

        const dark = girl.cloneNode() as HTMLImageElement;
        for (const name of ["data-art", "data-wind", "srcset", "sizes"]) dark.removeAttribute(name);
        dark.src = DARK_LENSES;
        girl.after(dark);
        clones.push(dark);
        follow(dark, path, { from: firstFrame("cool-girl"), to: 54 });

        const glint = layer("glint");
        follow(glint, (frame) => ({ ...lenses(frame), width: glint?.offsetWidth ?? 1, tilt: (frame - 51) * 12 }), {
          from: 51,
          to: 58,
          extra: (frame) => ({ opacity: 1, scale: String(Math.sin((Math.min(frame - 51, 7) / 7) * Math.PI) * 1.6) }),
        });
      }

      // One ace becomes three, then the front two slide away.
      const ace = find("ace-woman");
      if (ace) {
        const home = homing("ace-3", ace);
        const end = sample("ace-3", Infinity);
        const place = boxOf(ace);
        const beside = (name: "ace-1" | "ace-2"): Path => (frame) => {
          const at = sample(name, frame);
          return {
            x: place.x + (at.x - end.x) * stage.unit,
            y: place.y + (at.y - end.y) * stage.unit,
            width: (place.width * at.width) / end.width,
            tilt: at.tilt,
          };
        };
        const second = ace.cloneNode() as HTMLElement;
        const front = ace.cloneNode() as HTMLElement;
        for (const card of [second, front]) {
          card.removeAttribute("data-art");
          card.removeAttribute("data-wind");
          clones.push(card);
        }
        ace.after(second, front);
        const from = firstFrame("ace-3");
        follow(ace, home, { from });
        follow(second, beside("ace-2"), { from, to: 98 });
        follow(front, beside("ace-1"), { from, to: 102 });
      }

      // The welcome card. While it rises the footage shows it, down to the clip's
      // bottom edge; the real one shows only below that, for screens that go on.
      const card = find("swagat");
      if (card) {
        lift(card, 2);
        const ratio = card.offsetHeight / card.offsetWidth;
        follow(card, handOver(pinned("swagat", stage), homing("swagat", card), [108, 117]), {
          from: firstFrame("swagat"),
          extra: (frame) => {
            const at = sample("swagat", frame);
            const height = at.width * ratio;
            const hidden = frame < 92 ? (VIDEO.bottom - (at.y - height / 2)) / height : 0;
            return { clipPath: `inset(${(Math.min(Math.max(hidden, 0), 1) * 100).toFixed(2)}% 0 0 0)` };
          },
        });
      }

      // Everything else appears as the card settles.
      const arrive = (element: Element | null, frame: number, length = 7, scale = 0.94) =>
        play(element, [
          [frame, { opacity: 0, scale: String(scale) }, SOFT],
          [frame + length, { opacity: 1, scale: "1" }],
        ]);
      arrive(find("lotus"), 103);
      arrive(find("moustache-man"), 103);
      arrive(find("mamu-kaka-chai"), 104);
      arrive(find("jug"), 104);
      arrive(find("tea"), 105);
      arrive(find("sanskari-nahi-krantikari"), 106);
      arrive(find("entrance"), 106);
      arrive(find("hat-girl"), 107);
      arrive(find("and-she-lived"), 108);
      arrive(section.querySelector("h1"), 108, 9, 0.9);
      arrive(section.querySelector("[data-hero-cta]"), 111, 7, 0.92);
      play(section.querySelector(".navbar") ?? document.querySelector(".navbar") ?? section.querySelector("nav"), [
        [106, { opacity: 0 }],
        [109, { opacity: 1 }],
      ]);
      (section.querySelector("nav") ? section : document).querySelectorAll(".navbar a, nav a").forEach((link, index) =>
        play(link, [
          [107 + index * 0.7, { opacity: 0 }],
          [109.5 + index * 0.7, { opacity: 1 }],
        ]),
      );
    };

    const start = () => {
      draw();
      choreograph();
      // The clip is already running by now; join it where it is.
      animations.forEach((animation) => (animation.currentTime = video.currentTime * 1000));
      section.dataset.intro = "playing";
      followClip();
      skipEvents.forEach((type) => window.addEventListener(type, skip, { passive: true }));
      Promise.all(animations.map((animation) => animation.finished))
        .then(() => {
          if (cancelled) return;
          cleanUp();
          finishNow();
        })
        .catch(() => {});
    };

    const wait = (ms: number) => new Promise<false>((resolve) => setTimeout(() => resolve(false), ms));
    const visible = () =>
      new Promise<void>((resolve) => {
        if (!document.hidden) return resolve();
        const onShow = () => {
          if (document.hidden) return;
          document.removeEventListener("visibilitychange", onShow);
          resolve();
        };
        document.addEventListener("visibilitychange", onShow);
      });

    // Begin when the art is decoded, the tab is on screen and the clip is actually
    // playing (play() resolves once enough has buffered; iOS ignores preload, so
    // this is the only reliable signal). A slow connection or refused autoplay
    // gets the finished hero instead of a late or broken intro.
    (async () => {
      const lenses = new window.Image();
      lenses.src = DARK_LENSES;
      const images = [...section.querySelectorAll("img"), lenses];
      await Promise.race([Promise.all(images.map((image) => image.decode().catch(() => {}))), wait(3000)]);
      if (cancelled) return;
      await visible();
      if (cancelled) return;
      if (section.getBoundingClientRect().bottom <= 0) {
        finishNow();
        return;
      }
      const playing = await Promise.race([
        video.play().then(
          () => true,
          () => false,
        ),
        wait(2500),
      ]);
      if (cancelled) return;
      if (!playing) {
        video.pause();
        finishNow();
        return;
      }
      start();
    })();

    return () => {
      cancelled = true;
      video.pause();
      cleanUp();
    };
  }, []);

  if (done) return null;

  return (
    <div aria-hidden>
      {/* Source for the canvas below; never shown itself. */}
      <video
        ref={videoRef}
        src={CLIP}
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        className="pointer-events-none absolute h-px w-px opacity-0"
      />

      <div data-layer="dusk" className="pointer-events-none absolute inset-0 bg-[#1d0006] opacity-40 motion-reduce:hidden" />

      {/* Behind all the art: the corner arches and the hands reaching out of them. */}
      <div
        data-layer="arch-left"
        className="pointer-events-none absolute top-0 left-0 aspect-[560/400] w-[calc(var(--center-u)*267.4)] origin-top-left opacity-0 max-md:w-[44vw]"
      >
        <Image src="/images/hero/intro/arch-left.webp" alt="" fill sizes="44vw" loading="eager" />
      </div>
      <div
        data-layer="arch-right"
        className="pointer-events-none absolute top-0 right-0 aspect-[562/400] w-[calc(var(--center-u)*267.4)] origin-top-right opacity-0 max-md:w-[44vw]"
      >
        <Image src="/images/hero/intro/arch-right.webp" alt="" fill sizes="44vw" loading="eager" />
      </div>
      {(
        [
          ["hand-left", "2-finger"],
          ["hand-right", "hand-woman"],
        ] as const
      ).map(([name, file]) => (
        <div
          key={name}
          data-layer={name}
          className="pointer-events-none absolute top-0 left-0 aspect-square w-[calc(var(--center-u)*180)] opacity-0"
        >
          <Image src={`/images/hero/${file}.png`} alt="" fill sizes="30vw" loading="eager" />
        </div>
      ))}

      {/* In front of the side art, behind the footage. */}
      <div className={`${stageClass} z-2`}>
        {/* A hundred stage units wide, so the script can read the unit in pixels. */}
        <div ref={originRef} className="absolute w-[calc(var(--s)*100)]" />
        {["lotus-left", "lotus-right"].map((name) => (
          <div key={name} data-layer={name} className="absolute opacity-0" style={stageBox(0, 0, 107, 58.8)}>
            <Image src="/images/hero/lotus.png" alt="" fill sizes="20vw" loading="eager" />
          </div>
        ))}
        {["sunglasses", "sunglasses-back"].map((name) => (
          <div key={name} data-layer={name} className="absolute opacity-0" style={stageBox(0, 0, 87.9, 32.5)}>
            <Image src="/images/hero/intro/sunglasses.webp" alt="" fill sizes="20vw" loading="eager" />
          </div>
        ))}
      </div>

      {/* In front of everything: the footage, at the clip's crop of the video. */}
      <div className={`${stageClass} z-6`}>
        <canvas ref={canvasRef} data-layer="dancer" className="absolute opacity-0" style={stageBox(-238.8, -208.4, 477.6, 466.1)} />
      </div>
      <div
        data-layer="glint"
        className="pointer-events-none absolute top-0 left-0 z-6 h-10 w-10 bg-[#fff6d5] opacity-0 [clip-path:polygon(50%_0,58%_42%,100%_50%,58%_58%,50%_100%,42%_58%,0_50%,42%_42%)]"
      />
    </div>
  );
}
