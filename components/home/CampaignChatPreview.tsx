"use client";
import {useState} from "react";
import Image from "next/image";
const examples=[
 {label:"Chi phí",question:"Website có giá bao nhiêu?",answer:"Gói Starter từ 990.000đ, thiết kế riêng 1–3 trang. Thanh toán sau bàn giao."},
 {label:"Tiến độ",question:"Bao lâu có website?",answer:"Starter dự kiến 3–5 ngày làm việc, sau khi chốt phạm vi."},
 {label:"AI",question:"Chatbot dùng được bao lâu?",answer:"Business miễn phí AI 3 tháng; Signature miễn phí 6 tháng. Sau ưu đãi tính theo lượt gọi AI thực tế cuối tháng."}
];
export function CampaignChatPreview(){
 const [sample,setSample]=useState(examples[0]);
 const [draft,setDraft]=useState("");
 function send(){
  const q=draft.trim();if(!q)return;
  const normalized=q.toLocaleLowerCase("vi");
  const answer=/ai|chatbot|tháng/.test(normalized)?examples[2].answer:/bao lâu|thời gian|tiến độ|ngày/.test(normalized)?examples[1].answer:/giá|phí|tiền|gói/.test(normalized)?examples[0].answer:"Đây là bản demo phản hồi mẫu. Bạn có thể chọn Chi phí, Tiến độ hoặc AI để thử.";
  setSample({label:"",question:q,answer});setDraft("");
 }
 return <div className="campaign-chat-preview" aria-label="Minh họa chatbot tương tác">
  <div className="campaign-chat-head"><span className="campaign-chat-avatar" aria-hidden="true"><Image src="/branding/logo-symbol-black.svg" alt="" width={24} height={24} unoptimized/></span><div><strong>Aneslia Assistant</strong><small>Bản demo · Phản hồi mẫu</small></div><svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 5h12v8H9l-4 3v-3H4z"/></svg></div>
  <div className="campaign-chat-body" aria-live="polite">
   <p className="campaign-chat-customer">{sample.question}</p>
   <div className="campaign-chat-reply"><span className="campaign-chat-mini-avatar" aria-hidden="true"><Image src="/branding/logo-symbol-white.svg" alt="" width={14} height={14} unoptimized/></span><p>{sample.answer}</p></div>
  </div>
  <div className="campaign-chat-options" aria-label="Câu hỏi mẫu">{examples.map(item=><button type="button" key={item.label} aria-pressed={sample.label===item.label} onClick={()=>setSample(item)}>{item.label}</button>)}</div>
  <form className="campaign-chat-compose" onSubmit={e=>{e.preventDefault();send()}}><input aria-label="Nhập câu hỏi mẫu" value={draft} maxLength={120} onChange={e=>setDraft(e.target.value)} placeholder="Nhập câu hỏi..." autoComplete="off"/><button type="submit" aria-label="Gửi câu hỏi mẫu" disabled={!draft.trim()}><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m3 11 18-8-7 18-3-8-8-2Zm8 2L21 3"/></svg></button></form>
 </div>
}
