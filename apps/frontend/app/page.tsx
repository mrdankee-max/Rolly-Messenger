"use client";

import { motion } from "framer-motion";
import { MessageCircle, Search, Settings, Paperclip, Send } from "lucide-react";

export default function Home() {
  return <main className="shell">
    <aside className="sidebar">
      <header className="sidehead"><div className="brand"><span className="mark">R</span><b>Rolly</b></div><button aria-label="Настройки"><Settings size={19}/></button></header>
      <label className="search"><Search size={18}/><input placeholder="Поиск"/></label>
      <div className="empty"><MessageCircle size={30}/><b>Твои чаты появятся здесь</b><span>Rolly — место для общения</span></div>
    </aside>
    <section className="conversation">
      <div className="welcome"><motion.div initial={{y:18,opacity:0}} animate={{y:0,opacity:1}} transition={{duration:.35}} className="welcomeCard"><span className="mark large">R</span><h1>Добро пожаловать в Rolly</h1><p>Быстрый и удобный мессенджер.</p></motion.div></div>
      <footer className="composer"><button aria-label="Прикрепить"><Paperclip/></button><input placeholder="Написать сообщение..." disabled/><button className="send" aria-label="Отправить" disabled><Send/></button></footer>
    </section>
  </main>;
}
