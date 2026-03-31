"use client";

import { useMemo, useState } from "react";

export default function Home() {
  const [concepts, setConcepts] = useState<any[]>([]);
  const [storyboard, setStoryboard] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [selectedConceptIndex, setSelectedConceptIndex] = useState<number | null>(null);

  const [brief, setBrief] = useState({
    product: "",
    platform: "",
    audience: "",
    tone: "",
    sellingPoints: "",
  });

  const completionScore = useMemo(() => {
    const values = Object.values(brief);
    const filled = values.filter((v) => v.trim() !== "").length;
    return Math.round((filled / values.length) * 100);
  }, [brief]);

  const generateConcepts = async () => {
    setLoading(true);

    try {
      const res = await fetch("/api/generate-concepts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(brief),
      });

      const data = await res.json();
      setConcepts(data.concepts || []);
      setStoryboard(null);
      setSelectedConceptIndex(null);
    } catch (error) {
      console.error("生成失败", error);
    } finally {
      setLoading(false);
    }
  };

  const generateStoryboard = (concept: any, index: number) => {
    setSelectedConceptIndex(index);
    setStoryboard({
      title: concept.title + "｜30秒脚本",
      scenes: [
        {
          time: "0-3s",
          visual: `${brief.audience || "目标用户"}出现在熟悉的生活场景中`,
          text: "普通的一天，情绪平淡。",
        },
        {
          time: "3-6s",
          visual: `${brief.product || "产品"}进入画面，形成注意力焦点`,
          text: concept.slogan,
        },
        {
          time: "6-10s",
          visual: `镜头特写产品卖点：${brief.sellingPoints || "核心卖点"}`,
          text: "用户被瞬间吸引。",
        },
        {
          time: "10-15s",
          visual: "节奏加快，画面出现情绪变化或反转",
          text: concept.description,
        },
        {
          time: "15-30s",
          visual: "品牌信息收束，形成记忆点",
          text: `强化${brief.product || "产品"}在${brief.platform || "目标平台"}的传播印象。`,
        },
      ],
    });
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100">
      <div className="mx-auto max-w-7xl px-6 py-6">
        <div className="mb-6 flex items-center justify-between rounded-2xl border border-zinc-800 bg-zinc-950/80 px-4 py-3 backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-sm font-bold text-black">
              AI
            </div>
            <div>
              <div className="text-sm font-semibold">AI短视频创意生成器</div>
              <div className="text-xs text-zinc-500">Creative workflow demo</div>
            </div>
          </div>

          <div className="hidden items-center gap-2 md:flex">
            <span className="rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 text-xs text-zinc-400">
              Brief Completion {completionScore}%
            </span>
            <span className="rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 text-xs text-zinc-400">
              {loading ? "Generating..." : "Ready"}
            </span>
          </div>
        </div>

        <div className="mb-8 grid gap-4 md:grid-cols-[1.3fr,0.7fr]">
          <div>
            <div className="mb-3 inline-flex items-center rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 text-xs text-zinc-300">
              AI Product Demo
            </div>
            <h1 className="text-4xl font-bold tracking-tight">
              把 Brief 变成
              <span className="bg-gradient-to-r from-white to-zinc-500 bg-clip-text text-transparent">
                {" "}短视频创意
              </span>
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-400">
              面向短视频内容策划场景，输入产品信息、目标人群、平台和卖点，
              自动生成创意方向与脚本分镜，帮助快速完成从想法到内容结构的第一步。
            </p>
          </div>

          <div className="rounded-3xl border border-zinc-800 bg-zinc-950/80 p-5">
            <div className="text-xs text-zinc-500">当前状态</div>
            <div className="mt-2 text-lg font-semibold text-zinc-100">
              {loading ? "正在生成创意..." : "等待输入 Brief"}
            </div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-zinc-800">
              <div
                className="h-full rounded-full bg-white transition-all"
                style={{ width: `${completionScore}%` }}
              />
            </div>
            <div className="mt-2 text-xs text-zinc-500">
              已完成 {completionScore}% 的输入信息
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="rounded-3xl border border-zinc-800 bg-zinc-950/70 p-6 shadow-2xl shadow-black/30">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-lg font-semibold">Brief 输入</h2>
                <span className="rounded-full bg-zinc-800 px-2 py-1 text-xs text-zinc-400">
                  Step 1
                </span>
              </div>

              <div className="space-y-3">
                <Field
                  label="产品名"
                  placeholder="例如：气泡果汁"
                  value={brief.product}
                  onChange={(value) => setBrief({ ...brief, product: value })}
                />
                <Field
                  label="平台"
                  placeholder="例如：抖音 / 小红书"
                  value={brief.platform}
                  onChange={(value) => setBrief({ ...brief, platform: value })}
                />
                <Field
                  label="目标人群"
                  placeholder="例如：大学生 / 白领女性"
                  value={brief.audience}
                  onChange={(value) => setBrief({ ...brief, audience: value })}
                />
                <Field
                  label="风格"
                  placeholder="例如：搞笑 / 治愈 / 反转"
                  value={brief.tone}
                  onChange={(value) => setBrief({ ...brief, tone: value })}
                />
                <Field
                  label="核心卖点"
                  placeholder="例如：低糖 / 高颜值 / 高性价比"
                  value={brief.sellingPoints}
                  onChange={(value) =>
                    setBrief({ ...brief, sellingPoints: value })
                  }
                />
              </div>

              <button
                onClick={generateConcepts}
                className="mt-5 w-full rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-black transition hover:scale-[0.99] hover:opacity-90"
              >
                {loading ? "生成中..." : "生成创意方案"}
              </button>

              <div className="mt-4 rounded-2xl border border-zinc-800 bg-black p-4 text-xs leading-6 text-zinc-500">
                建议：产品名、平台、目标人群至少填写 3 项以上，生成效果会更完整。
              </div>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-3xl border border-zinc-800 bg-zinc-950/70 p-6 shadow-2xl shadow-black/30">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-lg font-semibold">创意方向</h2>
                <span className="rounded-full bg-zinc-800 px-2 py-1 text-xs text-zinc-400">
                  Step 2
                </span>
              </div>

              {concepts.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-zinc-800 bg-black p-8 text-center text-sm text-zinc-500">
                  暂无创意，请先生成
                </div>
              ) : (
                <div className="space-y-4">
                  {concepts.map((c, i) => {
                    const isSelected = selectedConceptIndex === i;
                    return (
                      <div
                        key={i}
                        className={`rounded-2xl border p-4 transition ${
                          isSelected
                            ? "border-white bg-zinc-900 shadow-lg shadow-white/5"
                            : "border-zinc-800 bg-black hover:border-zinc-700"
                        }`}
                      >
                        <div className="mb-2 flex items-center justify-between">
                          <h3 className="text-base font-semibold text-zinc-100">
                            {c.title}
                          </h3>
                          <span className="rounded-full bg-zinc-800 px-2 py-1 text-[10px] text-zinc-400">
                            Concept {i + 1}
                          </span>
                        </div>

                        <p className="text-sm font-medium text-zinc-300">
                          {c.slogan}
                        </p>

                        <p className="mt-2 text-sm leading-6 text-zinc-500">
                          {c.description}
                        </p>

                        <button
                          onClick={() => generateStoryboard(c, i)}
                          className={`mt-4 rounded-xl border px-3 py-2 text-sm transition ${
                            isSelected
                              ? "border-white bg-white text-black"
                              : "border-zinc-700 text-zinc-200 hover:bg-zinc-900"
                          }`}
                        >
                          {isSelected ? "已生成脚本" : "生成脚本"}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-3xl border border-zinc-800 bg-zinc-950/70 p-6 shadow-2xl shadow-black/30">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-lg font-semibold">脚本 & 分镜</h2>
                <span className="rounded-full bg-zinc-800 px-2 py-1 text-xs text-zinc-400">
                  Step 3
                </span>
              </div>

              {!storyboard ? (
                <div className="rounded-2xl border border-dashed border-zinc-800 bg-black p-8 text-center text-sm text-zinc-500">
                  请选择一个创意生成脚本
                </div>
              ) : (
                <div>
                  <div className="mb-4 rounded-2xl border border-zinc-800 bg-black p-4">
                    <h3 className="text-base font-semibold text-zinc-100">
                      {storyboard.title}
                    </h3>
                  </div>

                  <div className="space-y-3">
                    {storyboard.scenes.map((s: any, i: number) => (
                      <div
                        key={i}
                        className="rounded-2xl border border-zinc-800 bg-black p-4"
                      >
                        <div className="mb-2 text-xs font-semibold text-zinc-400">
                          {s.time}
                        </div>
                        <div className="text-sm font-medium text-zinc-200">
                          画面：{s.visual}
                        </div>
                        <div className="mt-2 text-sm leading-6 text-zinc-500">
                          {s.text}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  placeholder,
  value,
  onChange,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label className="mb-1 block text-xs text-zinc-400">{label}</label>
      <input
        className="w-full rounded-xl border border-zinc-800 bg-black px-3 py-2 text-sm outline-none placeholder:text-zinc-600 focus:border-zinc-600"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}