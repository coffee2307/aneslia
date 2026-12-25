/* HIVEN thin-line icons for audio features and page details. */
export type IconName="battery"|"anc"|"spatial"|"hires"|"charge"|"comfort"|"focus"|"driver"|"shield"|"mail"|"pin"|"clock";

const paths:Record<IconName,React.ReactNode>={
 battery:<><rect x="2.5" y="7.5" width="16" height="9" rx="2"/><path d="M21.5 10.5v3"/><path d="M6 10.5v3M9.5 10.5v3M13 10.5v3"/></>,
 anc:<><path d="M4 13a8 8 0 0 1 16 0"/><rect x="2.5" y="13" width="4" height="6" rx="1.6"/><rect x="17.5" y="13" width="4" height="6" rx="1.6"/></>,
 spatial:<><circle cx="12" cy="12" r="2"/><path d="M7.5 7.5a6.4 6.4 0 0 0 0 9M16.5 7.5a6.4 6.4 0 0 1 0 9M4.5 4.5a10.6 10.6 0 0 0 0 15M19.5 4.5a10.6 10.6 0 0 1 0 15"/></>,
 hires:<path d="M3 14v-4M7 17V7M11 20V4M15 17V7M19 14v-4M23 12v0"/>,
 charge:<><path d="M12.5 2.5 5 13.5h6l-1 8 8-11.5h-6l.5-7.5Z"/></>,
 comfort:<><path d="M4 14a8 8 0 0 1 16 0"/><path d="M4 14v3a2 2 0 0 0 2 2h1v-5H4ZM20 14v3a2 2 0 0 1-2 2h-1v-5h3Z"/></>,
 focus:<><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.5"/><path d="M12 1.5v4M12 18.5v4M1.5 12h4M18.5 12h4"/></>,
 driver:<><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/></>,
 shield:<><path d="M12 3 4.5 6v5.5c0 4.4 3.1 7.8 7.5 9.5 4.4-1.7 7.5-5.1 7.5-9.5V6L12 3Z"/><path d="m8.8 12 2.2 2.2 4.2-4.4"/></>,
 mail:<><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="m3.5 7 8.5 6.5L20.5 7"/></>,
 pin:<><path d="M12 21s6.5-5.6 6.5-11a6.5 6.5 0 1 0-13 0C5.5 15.4 12 21 12 21Z"/><circle cx="12" cy="10" r="2.4"/></>,
 clock:<><circle cx="12" cy="12" r="9"/><path d="M12 7v5.4l3.5 2"/></>
};

export function Icon({name}:{name:IconName}){
 return <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{paths[name]}</svg>;
}
