"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Archive, Bell, Check, CheckCheck, ChevronDown, CircleHelp, Image, Menu, MessageCircle, MoreHorizontal, Paperclip, Phone, Plus, Search, Send, Settings, Smile, Users, Video, X } from "lucide-react";

type Chat = { id:number; name:string; avatar:string; color:string; message:string; time:string; unread:number; online?:boolean; group?:boolean };
const initialChats: Chat[] = [];
const starter: {id:number;from:string;text:string;time:string}[] = [];

export default function Home() {
 const [chats,setChats]=useState<Chat[]>(()=>{if(typeof window==="undefined")return initialChats;try{const saved=JSON.parse(localStorage.getItem("rolly.chats")||"null")??initialChats;return Array.isArray(saved)?saved.filter((chat:Chat)=>!["Команда Rolly","Александр","Дизайн и идеи","Мама","Илья","Заметки"].includes(chat.name)):[];}catch{return initialChats;}});
 const [active,setActive]=useState<number | null>(null);
 const [query,setQuery]=useState("");
 const [tab,setTab]=useState("Все");
 const [message,setMessage]=useState("");
 const [messages,setMessages]=useState<Record<number,typeof starter>>(()=>{if(typeof window==="undefined")return {};try{const saved=JSON.parse(localStorage.getItem("rolly.messages")||"null")??{};delete saved[1];return saved;}catch{return {}; }});
 const [showInfo,setShowInfo]=useState(false);
 const [mobileList,setMobileList]=useState(true);
 const [dark,setDark]=useState(()=>typeof window==="undefined"?true:localStorage.getItem("rolly.theme")!=="light");
 useEffect(()=>{localStorage.setItem("rolly.chats",JSON.stringify(chats));},[chats]);
 useEffect(()=>{localStorage.setItem("rolly.messages",JSON.stringify(messages));},[messages]);
 useEffect(()=>{localStorage.setItem("rolly.theme",dark?"dark":"light");},[dark]);
 function createChat(){const name=window.prompt("Имя нового чата");if(!name?.trim())return;const id=Date.now();const chat:Chat={id,name:name.trim(),avatar:name.trim().slice(0,1).toUpperCase(),color:"#3288d8",message:"Новый чат",time:"Сейчас",unread:0};setChats(prev=>[chat,...prev]);setActive(id);setMobileList(false);setMessages(prev=>({...prev,[id]:[]}));}
 const selected=chats.find(c=>c.id===active) || null;
 const visible=useMemo(()=>chats.filter(c=>(c.name.toLowerCase().includes(query.toLowerCase())||c.message.toLowerCase().includes(query.toLowerCase()))&&(tab==="Все"||(tab==="Непрочитанные"&&c.unread>0)||(tab==="Личные"&&!c.group))),[chats,query,tab]);
 const current=active===null?[]:(messages[active]||[]);
 function sendMessage(){const value=message.trim();if(!value)return;if(active===null)return;setMessages(prev=>({...prev,[active]:[...(prev[active]||[]),{id:Date.now(),from:"me",text:value,time:new Date().toLocaleTimeString("ru-RU",{hour:"2-digit",minute:"2-digit"})}]}));setChats(prev=>prev.map(c=>c.id===active?{...c,message:value,time:"Сейчас"}:c));setMessage("");}
 return <main className={dark?"app":"app light"}>
  <aside className={mobileList?"sidebar":"sidebar hide-mobile"}>
   <header className="topbar"><button className="icon-btn menu-btn" aria-label="Меню" title="Меню" onClick={()=>setShowInfo(!showInfo)}><Menu/></button><div className="brand"><span className="brand-mark">r</span><span>rolly</span></div><button className="icon-btn" aria-label="Настройки" onClick={()=>setShowInfo(!showInfo)}><Settings size={19}/></button></header>
   <div className="search-wrap"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Поиск по чатам"/><button className="icon-btn tiny"><ChevronDown size={15}/></button></div>
   <nav className="tabs">{["Все","Непрочитанные","Личные"].map(t=><button key={t} onClick={()=>setTab(t)} className={tab===t?"active":""}>{t}</button>)}</nav>
   <div className="chat-list">{visible.map(chat=><button key={chat.id} className={"chat-row "+(active===chat.id?"selected":"")} onClick={()=>{setActive(chat.id);setMobileList(false);setChats(prev=>prev.map(c=>c.id===chat.id?{...c,unread:0}:c));}}>
    <span className="avatar" style={{background:chat.color}}>{chat.avatar}{chat.online&&<i/>}</span><span className="chat-copy"><span className="chat-line"><b>{chat.name}</b><time>{chat.time}</time></span><span className="chat-line preview"><span>{chat.message}</span>{chat.unread>0&&<em>{chat.unread}</em>}</span></span>
   </button>)}</div>
   <button className="new-chat" aria-label="Новый чат" title="Создать чат" onClick={createChat}><Plus size={24}/></button>
   <footer className="sidebar-foot"><span className="profile-avatar"><MessageCircle size={17}/></span><span><b>Rolly без аккаунта</b><small>Локальный режим · вход не нужен</small></span><MoreHorizontal size={19}/></footer>
  </aside>
  <section className={mobileList?"conversation hide-mobile":"conversation"}>
   {selected ? <><header className="chat-header"><button className="icon-btn back-btn" onClick={()=>setMobileList(true)}><ChevronDown/></button><span className="avatar small" style={{background:selected?.color||"#3288d8"}}>{selected?.avatar||"R"}</span><div className="head-name"><b>{selected.name}</b><small>{selected.online?"в сети":selected.group?"группа":"локальный чат"}</small></div><div className="head-actions"><button className="icon-btn" aria-label="Аудиозвонок"><Phone/></button><button className="icon-btn" aria-label="Видеозвонок"><Video/></button><button className="icon-btn" aria-label="Информация" onClick={()=>setShowInfo(!showInfo)}><MoreHorizontal/></button></div></header>
   <div className="messages-area"><div className="date-pill">Сегодня</div>{current.length?current.map(m=><motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} key={m.id} className={"message "+(m.from==="me"?"mine":"")}>{m.text}<span className="message-time">{m.time} {m.from==="me"&&<CheckCheck size={14}/>}</span></motion.div>):<div className="empty-chat"><span className="empty-icon"><MessageCircle size={28}/></span><b>Это начало вашей переписки</b><span>Напишите первое сообщение</span></div>}</div>
   <div className="composer"><button className="icon-btn attach" aria-label="Прикрепить файл"><Paperclip/></button><button className="icon-btn attach" aria-label="Смайлы"><Smile/></button><input value={message} onChange={e=>setMessage(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();sendMessage();}}} placeholder="Сообщение..." /><button className="send-btn" onClick={sendMessage} aria-label="Отправить"><Send size={19}/></button></div>
   <div className="composer-hint">Rolly · автономный режим · сообщения хранятся на этом устройстве</div></> : <div className="welcome-empty"><div className="welcome-mark">r</div><h2>Rolly</h2><p>Выберите чат или создайте новый, чтобы начать общение.</p><span>Ваши переписки будут храниться на этом устройстве.</span><button onClick={createChat}><Plus size={18}/> Создать чат</button></div>}
  </section>
  {showInfo&&<aside className="info-panel"><div className="info-top"><b>Информация</b><button className="icon-btn" onClick={()=>setShowInfo(false)}><X/></button></div><div className="info-profile"><span className="avatar big" style={{background:selected?.color||"#3288d8"}}>{selected?.avatar||"R"}</span><h3>{selected?.name||"Rolly"}</h3><span>{selected?.online?"в сети":selected?"информация о чате":"Пока нет чатов"}</span></div><div className="info-actions"><button><Bell/>Уведомления</button><button><Archive/>В архив</button><button onClick={()=>setDark(!dark)}><Settings/>Переключить тему</button><button><CircleHelp/>Помощь</button></div><p className="info-note">Rolly открыт без регистрации и входа. Сейчас чаты и тема сохраняются только на этом устройстве; серверной синхронизации пока нет.</p></aside>}
 </main>;
}
