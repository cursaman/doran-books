"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import {Heart, ChevronLeft} from "lucide-react";
import books from "./books.json";

export type Book = typeof books[number];
export function Brand(){
  return <Link className="brand flex items-center gap-2" href="/"><span aria-hidden/>도란책방</Link>;
}
export function Cover({book,page=0}:{book:Book;page?:number}) {
  const scene=book.pages[page-1];
  const index=scene?page-1:book.cover;
  const pos = (index%3)*50 + "% " + Math.floor(index/3)*100 + "%";
  return <div className="cover" role={scene?"img":undefined} aria-label={scene?.alt} aria-hidden={!scene}
    style={{backgroundPosition:pos,backgroundImage:scene?"url(/"+book.id+".webp)":undefined}}/>;
}
export function Badge({level}:{level:number}){
  return <span className="badge" data-level={level}>{level}단계</span>
}
type Key = "favorites" | "recent";
const keyFor = (key:Key)=>"doran:"+key;
const memory = new Map<Key,string[]>();
export function readList(key:Key):string[]{
  if(memory.has(key)) return memory.get(key)!;
  try {
    const list = JSON.parse(localStorage.getItem(keyFor(key)) || "[]");
    if(Array.isArray(list)) return list.filter(id=>books.some(b=>b.id===id));
  } catch {}
  return [];
}
export function saveList(key:Key,list:string[]){
  memory.set(key,list);
  try {localStorage.setItem(keyFor(key),JSON.stringify(list))} catch {}
  window.dispatchEvent(new Event("shelf-change"));
}
export function useList(key:Key){
  const [items,setItems]=useState<string[]>([]);
  useEffect(()=>{
    function update(){setItems(readList(key))}
    update();
    window.addEventListener("shelf-change",update);
    return ()=>window.removeEventListener("shelf-change",update);
  },[key]);
  return items;
}
export function Like({book}:{book:Book}){
  const ids=useList("favorites");
  const liked=ids.includes(book.id);
  return <button className="like" aria-label={book.title+" 좋아요"} aria-pressed={liked}
    onClick={()=>saveList("favorites",liked?ids.filter(id=>id!==book.id):[book.id,...ids])}>
    <Heart size={22} fill={liked?"currentColor":"none"}/>
  </button>
}
export function Back({href,label}:{href:string,label:string}){
  return <Link className="back inline-flex items-center gap-1" href={href}><ChevronLeft size={21}/>{label}</Link>
}
export function shelfUrl(view:string,level:number,search:string){
  const p=new URLSearchParams();
  if(["favorites","recent"].includes(view)) p.set("view",view);
  if(level>=1 && level<=6)p.set("level",String(level));
  if(search)p.set("q",search);
  return p.size?"/?"+p.toString():"/";
}

