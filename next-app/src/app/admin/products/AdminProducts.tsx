"use client";
import { useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

type Row = { id:string; slug:string; title:string; description:string; price_pence:number; image_urls:string[]; active:boolean; availability:string; product_variants:{size:string;stock:number}[] };
const SIZE_SET = ["S","M","L","XL","2XL"];

export default function AdminProducts({ initialProducts }: { initialProducts: Row[] }) {
  const supabase = createSupabaseBrowserClient();
  const [rows,setRows]=useState(initialProducts);
  const [editing,setEditing]=useState<Row|null>(null);
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState("");
  const blank:Row={id:"",slug:"",title:"",description:"",price_pence:0,image_urls:[],active:true,availability:"available",product_variants:SIZE_SET.map(size=>({size,stock:10}))};
  const [form,setForm]=useState<Row>(blank);
  const [photo,setPhoto]=useState<File|null>(null);
  function begin(row?:Row){setEditing(row??null);setForm(row?{...row,product_variants:SIZE_SET.map(s=>row.product_variants.find(v=>v.size===s)??{size:s,stock:0})}:{...blank,product_variants:SIZE_SET.map(size=>({size,stock:10}))});setPhoto(null);setMessage("");}
  function setField<K extends keyof Row>(key:K,value:Row[K]){setForm(f=>({...f,[key]:value}));}
  async function save(e:React.FormEvent){e.preventDefault();setBusy(true);setMessage("");try{
    let imageUrls=form.image_urls;
    if(photo){const key=`${form.slug}/${Date.now()}-${photo.name.replace(/[^a-zA-Z0-9._-]/g,"-")}`;const uploaded=await supabase.storage.from("product-images").upload(key,photo,{upsert:true});if(uploaded.error)throw uploaded.error;const pub=supabase.storage.from("product-images").getPublicUrl(key);imageUrls=[pub.data.publicUrl,...imageUrls.filter(x=>x!==pub.data.publicUrl)];}
    const payload={slug:form.slug.trim(),title:form.title.trim(),description:form.description,price_pence:Number(form.price_pence),image_urls:imageUrls,active:form.active,availability:form.active?"available":"out_of_stock",updated_at:new Date().toISOString()};
    const saved=editing?await supabase.from("products").update(payload).eq("id",editing.id).select("id").single():await supabase.from("products").insert(payload).select("id").single();if(saved.error)throw saved.error;
    const variantRows=form.product_variants.map(v=>({product_id:saved.data.id,size:v.size,stock:Number(v.stock)}));const vr=await supabase.from("product_variants").upsert(variantRows,{onConflict:"product_id,size"});if(vr.error)throw vr.error;
    const refresh=await supabase.from("products").select("*,product_variants(size,stock)").order("created_at",{ascending:false});if(refresh.error)throw refresh.error;setRows(refresh.data??[]);setMessage("Product saved.");begin();
  }catch(err){setMessage(err instanceof Error?err.message:"Save failed");}finally{setBusy(false);}}
  async function remove(row:Row){if(!window.confirm(`Delete ${row.title}?`))return;const result=await supabase.from("products").delete().eq("id",row.id);if(result.error){setMessage(result.error.message);return;}setRows(r=>r.filter(x=>x.id!==row.id));}
  return <div><div className="mb-5 flex justify-between"><p>{rows.length} products</p><button className="cta" type="button" onClick={()=>begin()}><span>Add product</span></button></div>{message&&<p role="status" className="mb-4">{message}</p>}
    {editing!==null||form.title!==""?<form className="mb-10 grid max-w-2xl gap-3 border p-5" onSubmit={save}><h3>{editing?"Edit product":"New product"}</h3><input className="footer__field" required placeholder="Slug" value={form.slug} onChange={e=>setField("slug",e.target.value)}/><input className="footer__field" required placeholder="Product name" value={form.title} onChange={e=>setField("title",e.target.value)}/><textarea className="footer__field" placeholder="Description" value={form.description} onChange={e=>setField("description",e.target.value)}/><label>Price in pence<input className="footer__field block w-full" type="number" min="0" value={form.price_pence} onChange={e=>setField("price_pence",Number(e.target.value))}/></label><label>Product photo<input className="block" type="file" accept="image/*" onChange={e=>setPhoto(e.target.files?.[0]??null)}/></label><fieldset><legend>Stock by size</legend>{form.product_variants.map((v,i)=><label className="mr-3 inline-flex gap-2" key={v.size}>{v.size}<input aria-label={`Stock ${v.size}`} type="number" min="0" value={v.stock} onChange={e=>setField("product_variants",form.product_variants.map((x,j)=>i===j?{...x,stock:Number(e.target.value)}:x))}/></label>)}</fieldset><label><input type="checkbox" checked={form.active} onChange={e=>setField("active",e.target.checked)}/> Active</label><div className="flex gap-3"><button className="cta" disabled={busy}><span>{busy?"Saving…":"Save product"}</span></button><button type="button" onClick={()=>begin()}>Cancel</button></div></form>:null}
    <div className="grid gap-3">{rows.map(row=><article className="flex flex-wrap items-center justify-between gap-4 border-b py-3" key={row.id}><div><strong>{row.title}</strong><p>{row.slug} · {row.price_pence} pence · {row.product_variants.map(v=>`${v.size}:${v.stock}`).join(" ")}</p></div><div className="flex gap-3"><button onClick={()=>begin(row)}>Edit</button><button className="underline" onClick={()=>remove(row)}>Delete</button></div></article>)}</div>
  </div>;
}
