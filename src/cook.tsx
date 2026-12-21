"use client";
import { Cost } from "./cost";
import { Finish } from "./finish";
import { Demo } from "./demo";
import { Food } from "./food";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, X, RotateCcw, AlarmClock } from "lucide-react";
import { Recipe, amount } from "./data/recipes";
import { Ingredients } from "./ingredients";
import { useLocal } from "./shared";
function clock(t: number) {
  return [Math.floor(t / 60), t % 60]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
}
function Timer({ duration }: { duration: number }) {
  const [left, set] = useState(duration),
    [end, run] = useState(0);
  const audio = useRef<AudioContext | null>(null);
  useEffect(
    () => () => {
      audio.current?.close();
    },
    [],
  );
  useEffect(() => {
    if (!end) return;
    let fired = false;
    function tick() {
      const n = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      set(n);
      if (!n && !fired) {
        fired = true;
        run(0);
        navigator.vibrate?.([200, 100, 200]);
        const ctx = audio.current;
        if (ctx) {
          const osc = ctx.createOscillator(),
            gain = ctx.createGain();
          gain.gain.value = 0.18;
          osc.frequency.value = 785;
          osc.connect(gain).connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.7);
        }
      }
    }
    const id = setInterval(tick, 200);
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [end]);
  return (
    <div className="timer">
      <div className="row">
        <AlarmClock />
        <strong>{clock(left)}</strong>
        <button
          className="secondary"
          onClick={() => {
            if (end) {
              run(0);
              return;
            }
            try {
              audio.current ??= new AudioContext();
              void audio.current.resume();
            } catch {}
            run(Date.now() + (left || duration) * 1000);
          }}
        >
          {end
            ? "Jeda"
            : !left
              ? "Ulang"
              : left === duration
                ? "Mulai"
                : "Lanjut"}
        </button>
        <button
          aria-label="Reset timer"
          onClick={() => {
            run(0);
            set(duration);
          }}
        >
          <RotateCcw />
        </button>
      </div>
      <span role="status">
        {!left
          ? "Waktu habis!"
          : end
            ? "Timer berjalan"
            : left < duration
              ? "Timer dijeda"
              : ""}
      </span>
    </div>
  );
}
export function Cook({ r }: { r: Recipe }) {
  const [i, step] = useLocal("step" + r.slug, 0),
    [scale] = useLocal("scale" + r.slug, 1),
    [, last] = useLocal("last", "");
  const [finish, set] = useState<number | null>(null),
    start = useRef(0),
    touch = useRef([0, 0]),
    router = useRouter();
  const url = "/resep/" + r.slug,
    s = r.steps[i] || r.steps[0];
  function move(by: number) {
    if (finish !== null) return;
    if (i + by >= r.steps.length) {
      window.scrollTo(0, 0);
      set(Math.round((Date.now() - start.current) / 1000));
      step(0);
      last("");
      return;
    }
    step(Math.max(0, i + by));
    window.scrollTo(0, 0);
  }
  useEffect(() => {
    start.current = Date.now();
    last(r.slug);
    let lock: WakeLockSentinel | undefined,
      disposed = false;
    async function wake() {
      if (!document.hidden && navigator.wakeLock)
        try {
          const l = await navigator.wakeLock.request("screen");
          if (disposed) await l.release();
          else lock = l;
        } catch {}
    }
    wake();
    document.addEventListener("visibilitychange", wake);
    return () => {
      disposed = true;
      lock?.release();
      document.removeEventListener("visibilitychange", wake);
    };
  }, [r.slug]);
  useEffect(() => {
    function keys(e: KeyboardEvent) {
      if (
        document.querySelector("dialog[open]") ||
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLSelectElement
      )
        return;
      if (e.key === "Escape") router.push(url);
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    }
    window.addEventListener("keydown", keys);
    return () => window.removeEventListener("keydown", keys);
  });
  if (finish !== null)
    return (
      <div className="wrap stack text-center finish">
        <Finish
          time={clock(finish)}
          title={r.title}
          steps={r.steps.length}
          serves={scale * r.serves}
        />
        <Cost r={r} scale={scale} />
        <button
          className="primary"
          onClick={() => {
            start.current = Date.now();
            last(r.slug);
            set(null);
          }}
        >
          Masak lagi
        </button>
        <Link className="secondary" href="/resep">
          Resep lain
        </Link>
      </div>
    );
  return (
    <div
      className="wrap narrow cook"
      onTouchStart={(e) =>
        (touch.current = [e.touches[0].clientX, e.touches[0].clientY])
      }
      onTouchEnd={(e) => {
        const x = e.changedTouches[0].clientX - touch.current[0];
        if (
          Math.abs(x) > 70 &&
          Math.abs(x) >
            Math.abs(e.changedTouches[0].clientY - touch.current[1]) * 2
        )
          move(x < 0 ? 1 : -1);
      }}
    >
      <div className="row">
        <strong>{r.title}</strong>
        <Link aria-label="Keluar" className="secondary" href={url}>
          <X />
        </Link>
      </div>
      <div className="segments">
        {r.steps.map((_, j) => (
          <div key={j} className={j <= i ? "done" : ""} />
        ))}
      </div>
      <section className="stack step" key={i}>
        <b className="red">
          Langkah {i + 1} dari {r.steps.length}
        </b>
        <h1>{s.title}</h1>
        <Demo title={s.title} dish={r.title} />
        <p>{s.text}</p>
        {!!s.refs.length && (
          <div className="flex flex-wrap gap-2">
            {s.refs.map((k) => (
              <div className="stepItem" key={k}>
                <Food name={r.ingredients[k].name} />
                <span>
                  {amount(r.ingredients[k], scale)} {r.ingredients[k].name}
                </span>
              </div>
            ))}
          </div>
        )}
        {s.seconds && <Timer duration={s.seconds} />}
      </section>
      <Cost r={r} scale={scale} />
      <details className="panel">
        <summary>Daftar bahan · {scale * r.serves} porsi</summary>
        <Ingredients r={r} />
      </details>
      <footer>
        <button disabled={!i} className="secondary" onClick={() => move(-1)}>
          <ArrowLeft />
          Kembali
        </button>
        <button className="primary" onClick={() => move(1)}>
          {i === r.steps.length - 1 ? "Selesai" : "Berikutnya"}
          <ArrowRight />
        </button>
      </footer>
    </div>
  );
}
