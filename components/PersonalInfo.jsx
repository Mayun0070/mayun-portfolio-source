"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import ProfileDetails from "./ProfileDetails";
import SectionEntrance from "./SectionEntrance";

const sections = [
  { id: "about", number: "01", title: "关于我" },
  { id: "work", number: "02", title: "作品目录" },
  { id: "contact", number: "03", title: "联系方式" },
];

export default function PersonalInfo({ initialPage = "work" }) {
  const mainRef = useRef(null);
  const [page, setPage] = useState(initialPage);

  function showPage(id) {
    if (id === page) return;
    mainRef.current.scrollTop = 0;
    setPage(id);
  }

  return (
    <main ref={mainRef} className="profile-standalone">
      <div key={page} className="personal-content">
        <header className="profile-header">
          <span className="mayun-brand">MaYun</span>
          <nav aria-label="个人信息导航">
            <Link href="/">回到首页</Link>
            <Link href="/works" onClick={(event) => {
              if (initialPage === "work") {
                event.preventDefault();
                showPage("work");
              }
            }}>返回目录</Link>
            <button type="button" onClick={() => showPage("contact")}>联系方式</button>
            <Link href="/about" onClick={(event) => {
              if (initialPage === "about") {
                event.preventDefault();
                showPage("about");
              }
            }}>关于我</Link>
          </nav>
          <div className="profile-tabs">
            {sections.map(({ id, number, title }) => (
              <button key={id} type="button" aria-current={page === id ? "page" : undefined}
                onClick={() => showPage(id)} className={`personal-band personal-band-${id}`}>
                <span><span>{number}</span>{title}</span>
              </button>
            ))}
          </div>
        </header>
        <ProfileDetails page={page} />
        <SectionEntrance />
      </div>
    </main>
  );
}
