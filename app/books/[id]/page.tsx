import {notFound} from "next/navigation";
import books from "../../books.json";
import BookView from "./view";

export function generateStaticParams(){
  return books.map(({id})=>({id}));
}
export default async function BookPage({params,searchParams}:PageProps<"/books/[id]">){
  const {id}=await params;
  const book=books.find(b=>b.id===id);
  if(!book)notFound();
  const {view,level,q,page}=await searchParams;
  const query=new URLSearchParams();
  if(view==="favorites"||view==="recent")query.set("view",view);
  if(typeof level==="string"&&/^[1-6]$/.test(level))query.set("level",level);
  if(typeof q==="string"&&q)query.set("q",q);
  const current=Number(page);
  return <BookView book={book} query={query.toString()} page={Number.isInteger(current)&&current>=1&&current<=book.pages.length?current:0}/>
}
