"use client";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { BookOpen, Clock3, Heart, Search, Shuffle, X, LibraryBig, Shapes } from "lucide-react";
import books from "./books.json";
import { Badge, Brand, Cover, Like, shelfUrl, useList } from "./library";

const views=[["all","전체 책장",BookOpen],["favorites","좋아하는 책",Heart],["recent","최근 읽은 책",Clock3]] as const;
export default function Shelf(){
  const params=useSearchParams(), router=useRouter();
  const view=views.find(([k])=>k===params.get("view"))||views[0];
  const q=params.get("q")||"";
  const level=[1,2,3,4,5,6].find(n=>n===Number(params.get("level")))||0;
  const favorites=useList("favorites"), recent=useList("recent");
  const list=view[0]==="all"?books:(view[0]==="recent"?recent:favorites).flatMap(id=>books.filter(b=>b.id===id));
  const filtered=list.filter(b=>(!level||b.level===level)&&b.title.replaceAll(" ","").includes(q.replaceAll(" ","")));
  const href=(slug:string)=>"/books/"+slug+shelfUrl(view[0],level,q).slice(1);
  function update(n:number,value:string){
    window.history.replaceState(null,"",shelfUrl(view[0],n,value));
  }
  return <>
    <header><div className="wrap top">
      <Brand/>
      <nav className="flex" aria-label="책장">
        {views.map(([k,t,I])=><Link key={k} href={shelfUrl(k,0,"")} aria-current={view[0]===k?"page":undefined}><I size={20}/>{t}</Link>)}
      </nav>
      <label className="search flex items-center gap-2">
        <Search size={21}/><input placeholder="책 제목 검색" aria-label="책 제목 검색" value={q} onChange={e=>update(level,e.target.value)}/>
        {q&&<button aria-label="검색어 지우기" onClick={()=>update(level,"")}><X size={18}/></button>}
      </label>
    </div></header>
    <main className="wrap pb-16">
      <section className="hero">
        <h1>오늘은 어떤 책을<br/><em>읽어 볼까요?</em></h1>
        <button className="primary" onClick={()=>router.push(href(books[Math.floor(Math.random()*books.length)].id))}><Shuffle size={19}/>한 권 골라 줘!</button>
      </section>
      <section aria-label="책 목록">
        <div className="sectionline flex items-center justify-between">
          <h2 className="flex items-center gap-2"><LibraryBig className="text-emerald-700" size={29}/>{q?"검색 결과":view[0]==="all"?"단계별 동화":view[1]}<small>{filtered.length}권</small></h2>
          <div className="levels flex" role="group" aria-label="읽기 단계">
            {[0,1,2,3,4,5,6].map(n=><button key={n} data-level={n} aria-label={n?n+"단계":"전체"} aria-pressed={n===level} onClick={()=>update(n,q)}>
              {n?<><b>{n}</b>단계</>:<><Shapes size={17}/>전체</>}
            </button>)}
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 collection">
          {filtered.map(b=><article key={b.id}>
            <Link href={href(b.id)}><Cover book={b}/><h3>{b.title}</h3><Badge level={b.level}/></Link>
            <Like book={b}/>
          </article>)}
        </div>
        {!filtered.length&&<div className="empty text-center">
          <p>{q||level?"조건에 맞는 책이 없어요.":view[0]==="favorites"?"마음에 드는 책의 하트를 눌러 보세요.":"읽기 시작한 책이 여기에 모여요."}</p>
          <Link href="/">전체 책장 보기</Link>
        </div>}
      </section>
    </main>
  </>
}
