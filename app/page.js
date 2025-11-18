"use client";

import { Button } from "antd";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <div style={{ padding: 24 }}>
      <h1>Welcome</h1>
      <p>Pilih halaman untuk melihat demo SSG & SSR:</p>

      <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
        <Button type="primary" onClick={() => router.push("/ssg-students")}>
          Go to SSG Students
        </Button>

        <Button type="default" onClick={() => router.push("/ssr-students")}>
          Go to SSR Students
        </Button>
      </div>
    </div>
  );
}
