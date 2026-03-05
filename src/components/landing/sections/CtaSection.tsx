"use client";

import { useState, type FormEvent } from "react";

const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
const phoneRegex = /^(\+?\d{1,4}[\s-]?)?(\d[\s-]?){7,14}\d$/;

export function CtaSection() {
  const [nameValue, setNameValue] = useState("");
  const [contactValue, setContactValue] = useState("");
  const [error, setError] = useState("");
  const [submitState, setSubmitState] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [submitMessage, setSubmitMessage] = useState("");
  const apiUrl = process.env.NEXT_PUBLIC_CTA_API_URL;

  const validate = (value: string) => {
    if (!value.trim()) {
      return "请输入邮箱或手机号";
    }
    if (!emailRegex.test(value) && !phoneRegex.test(value)) {
      return "邮箱或手机号格式不正确";
    }
    return "";
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextError = validate(contactValue);
    setError(nextError);
    setSubmitState("idle");
    setSubmitMessage("");
    if (nextError) {
      return;
    }
    if (!apiUrl) {
      setSubmitState("error");
      setSubmitMessage("服务暂不可用，请稍后再试");
      return;
    }
    setSubmitState("submitting");

    try {
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: nameValue.trim() || null,
          contact: contactValue.trim(),
          source: "landing-cta",
        }),
      });
      const payload = await response.json().catch(() => null);
      if (!response.ok) {
        setSubmitState("error");
        setSubmitMessage(payload?.message || "提交失败，请稍后再试");
        return;
      }
      setSubmitState("success");
      setSubmitMessage("已提交，我们会尽快联系您。");
      setNameValue("");
      setContactValue("");
      setError("");
    } catch {
      setSubmitState("error");
      setSubmitMessage("提交失败，请稍后再试");
    }
  };
  // 动画注释:
  // - 入口: 卡片淡入 + CTA 按钮轻微上浮并出现
  // - 鼠标交互: hover 时光晕亮起, 按钮有微小 scale 动效
  // 初版 timeline (GSAP 伪代码):
  /*
    const tl = gsap.timeline();
    tl.from('[data-cta-card]', { y: 18, opacity: 0, duration: 0.6 })
      .from('button', { y: 12, opacity: 0, stagger: 0.08 }, '-=0.3');
  */

  return (
    <section
      id="contact"
      data-cta
      data-section="cta"
      className="relative overflow-hidden border-t border-white/10 py-24 sm:py-28 bg-[#0a0f1d]"
    >
      {/* 背景：统一的渐变 + 网格 */}
      <div data-section-bg className="pointer-events-none absolute inset-0 z-0">
        {/* 主渐变 */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(56,189,248,0.12),transparent),radial-gradient(ellipse_80%_50%_at_50%_100%,rgba(99,102,241,0.12),transparent)]" />
        {/* 细网格 */}
        <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(to_right,rgba(180,200,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(180,200,255,0.08)_1px,transparent_1px)] [background-size:64px_64px]" />
        {/* 点阵 */}
        <div className="absolute inset-0 opacity-16 [background-image:radial-gradient(rgba(180,200,255,0.22)_1px,transparent_1px)] [background-size:18px_18px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div
          data-cta-card
          className="relative rounded-2xl border border-white/12 bg-white/4 p-12 md:p-14 backdrop-blur shadow-[0_30px_140px_rgba(0,0,0,0.55)] overflow-hidden"
        >
          {/* 装饰光晕 */}
          <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-cyan-400/18 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-fuchsia-500/12 blur-3xl" />

          <div className="relative">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-4 py-2 text-xs text-white/80 backdrop-blur mb-5">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.6)]" />
              <span className="tracking-wide">DEMO / 预约演示</span>
            </div>
            <h2 className="mt-5 text-3xl font-semibold leading-tight sm:text-4xl bg-clip-text text-transparent bg-linear-to-r from-cyan-300 via-indigo-300 to-purple-400">
              申请产品演示
            </h2>
            <p className="mt-3 text-base sm:text-lg text-white/75 max-w-2xl">
              留下联系方式，我们将在 24 小时内为您提供专属演示服务。
            </p>
            <div className="mt-8 rounded-2xl border border-white/12 bg-slate-950/40 p-3 sm:p-4 backdrop-blur shadow-[0_16px_70px_rgba(0,0,0,0.35)]">
              <div className="relative mt-3 overflow-hidden rounded-xl border border-white/10 bg-white/3">
                <div className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(180deg,rgba(10,15,29,0.15)_0%,rgba(10,15,29,0.0)_18%,rgba(10,15,29,0.0)_82%,rgba(10,15,29,0.25)_100%)]" />
                <iframe
                  title="预约演示表单"
                  src="https://vhiupgeqsr.feishu.cn/share/base/form/shrcnRHRLovZgDGvPJVC21y6qde"
                  className="w-full h-130 border-0"
                  loading="lazy"
                ></iframe>
              </div>
              <p className="mt-3 text-xs text-white/55">提交后我们会在 24 小时内联系您，信息仅用于演示安排。</p>
            </div>
            {/* <form
              onSubmit={handleSubmit}
              className="mt-10 grid gap-5 rounded-2xl border border-white/12 bg-white/4 p-5 sm:p-6 backdrop-blur shadow-[0_10px_40px_rgba(0,0,0,0.25)]"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-2" htmlFor="cta-name">
                  <span className="text-xs font-medium text-white/70">姓名（选填）</span>
                  <input
                    id="cta-name"
                    type="text"
                    autoComplete="name"
                    placeholder="怎么称呼您"
                    value={nameValue}
                    onChange={(event) => {
                      setNameValue(event.target.value);
                      if (submitState !== "idle") {
                        setSubmitState("idle");
                        setSubmitMessage("");
                      }
                    }}
                    className="h-12 w-full rounded-xl border border-white/15 bg-white/5 px-4 text-sm text-white outline-none transition placeholder:text-white/40 focus:border-cyan-300/70 focus:ring-2 focus:ring-indigo-400/25"
                  />
                </label>
                <label className="flex flex-col gap-2" htmlFor="cta-contact">
                  <span className="text-xs font-medium text-white/70">邮箱或手机号</span>
                  <input
                    id="cta-contact"
                    type="text"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="邮箱或手机号"
                    value={contactValue}
                    onChange={(event) => {
                      const nextValue = event.target.value;
                      setContactValue(nextValue);
                      if (error) {
                        setError(validate(nextValue));
                      }
                      if (submitState !== "idle") {
                        setSubmitState("idle");
                        setSubmitMessage("");
                      }
                    }}
                    onBlur={() => setError(validate(contactValue))}
                    className="h-12 w-full rounded-xl border border-white/15 bg-white/5 px-4 text-sm text-white outline-none transition placeholder:text-white/40 focus:border-cyan-300/70 focus:ring-2 focus:ring-indigo-400/25"
                  />
                </label>
              </div>
              <button
                type="submit"
                disabled={submitState === "submitting"}
                className="h-12 w-full rounded-xl bg-linear-to-r from-cyan-300 via-indigo-300 to-purple-400 px-6 text-sm font-semibold text-slate-950 shadow-[0_12px_40px_rgba(34,211,238,0.22)] transition hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/60 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {submitState === "submitting" ? "提交中..." : "获取演示"}
              </button>
              <div className="flex flex-col gap-2 border-t border-white/10 pt-3 text-xs sm:flex-row sm:items-center sm:justify-between">
                <p className="text-white/60">仅用于联系，不会公开或骚扰。</p>
                <p
                  className={`text-right text-xs ${
                    submitState === "success"
                      ? "text-emerald-300"
                      : submitState === "error" || error
                        ? "text-rose-300"
                        : "text-white/60"
                  }`}
                >
                  {submitState === "success" || submitState === "error"
                    ? submitMessage
                    : error || "支持邮箱或手机号格式"}
                </p>
              </div>
            </form> */}
          </div>
        </div>
      </div>
    </section>
  );
}
