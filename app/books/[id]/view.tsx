"use client";
import {useEffect} from "react";
import Link from "next/link";
import {BookOpen,ChevronRight,ChevronLeft,Check} from "lucide-react";
import {Back,Brand,Like,Cover,Badge,readList,saveList,type Book} from "../../library";

export default function BookView({book,query,page}:{book:Book;query:string;page:number}){
  const suffix=query?"?"+query:"";
  const back="/"+suffix, detail="/books/"+book.id+suffix;
  const url=(p:number)=>detail+(query?"&":"?")+"page="+p;
  const total=book.pages.length;
  useEffect(()=>{
    if(page)saveList("recent",[book.id,...readList("recent").filter(id=>id!==book.id)]);
  },[page,book.id]);
  return <>
    <header><div className="wrap flex items-center justify-between h-20"><Brand/><Back label="책장으로" href={back}/></div></header>
    <main className="wrap">
      {page?<section className="reader">
        <div className="flex items-center justify-between"><Back href={detail} label={book.title}/><span>{page} / {total}쪽</span></div>
        <div className="spread" data-level={book.level}>
          <Cover book={book} page={page}/>
          <p aria-live="polite">{book.pages[page-1].text}</p>
        </div>
        <div className="flex items-center justify-between">
          <Link replace scroll={false} className="back flex items-center" href={page===1?detail:url(page-1)}><ChevronLeft/>{page===1?"책 소개":"이전 쪽"}</Link>
          {page<total?<Link replace scroll={false} className="primary" href={url(page+1)}>다음 쪽<ChevronRight size={20}/></Link>:<Link className="primary" href={back}><Check size={20}/>다 읽었어요</Link>}
        </div>
      </section>:<section className="detail">
        <Cover book={book}/>
        <div>
          <Badge level={book.level}/>
          <div className="flex items-center gap-4"><h1>{book.title}</h1><Like book={book}/></div>
          <p>{book.description}</p>
          {total?<Link className="primary" href={url(1)}><BookOpen size={21}/>읽기 시작</Link>:<>
            <button className="primary" disabled>본문 준비 중</button>
            <Link className="block mt-5 underline underline-offset-4" href={"/books/carrot"+suffix}>지금 읽을 수 있는 책 보기</Link>
          </>}
        </div>
      </section>}
    </main>
  </>
}
