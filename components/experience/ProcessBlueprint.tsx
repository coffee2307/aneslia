type Stage={n:string;title:string;description:string;deliverable:string;customer:string;studio:string};
export function ProcessBlueprint({stages}:{stages:Stage[]}){
 return <ol className="athena-process-steps" aria-label="Sáu bước triển khai website">
  {stages.map(s=><li key={s.n} className="athena-process-step">
   <span className="athena-step-number">{s.n}</span>
   <div><h2>{s.title}</h2><p>{s.description}</p>
    <details><summary>Việc của bạn và Aneslia</summary><dl><div><dt>Bạn</dt><dd>{s.customer}</dd></div><div><dt>Aneslia</dt><dd>{s.studio}</dd></div></dl></details>
   </div>
   <div className="athena-step-output"><span>Kết quả</span><p>{s.deliverable}</p></div>
  </li>)}
 </ol>;
}
