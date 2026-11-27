import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

type Counts = Record<string, { total: number; today: number }>;

const LABELS: Record<string, string> = {
  guide_open: "微信打开引导页",
  download_open: "浏览器进入下载页",
  ios_click: "点击 iOS",
  android_click: "点击安卓下载",
  tf_store_click: "前往下载 TestFlight",
  tf_join_click: "打开 TestFlight 邀请",
  rank_click: "打开人气榜",
  community_click: "进入社区",
};

export const Route = createFileRoute("/stats")({
  component: StatsPage,
});

function StatsPage() {
  const [counts, setCounts] = useState<Counts | null>(null);

  useEffect(() => {
    void fetch("/api/stats")
      .then((res) => res.json())
      .then((body: { counts: Counts }) => setCounts(body.counts))
      .catch(() => setCounts({}));
  }, []);

  return (
    <main className="dl">
      <header className="dl-bar">推广点击</header>
      <div className="dl-body">
        <section className="dl-card">
          {counts
            ? Object.entries(LABELS).map(([key, label]) => (
                <p className="dl-link" key={key}>
                  {label}
                  <strong>
                    今日 {counts[key]?.today ?? 0} · 累计 {counts[key]?.total ?? 0}
                  </strong>
                </p>
              ))
            : <p className="dl-sub">正在读取</p>}
        </section>
        <p className="dl-foot">按人查询：/api/clicks?vid= 或 ?click_id=。社区注册要收下链接里的 click_id 和 vid。</p>
      </div>
    </main>
  );
}
