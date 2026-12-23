"use client";
import Image,{type ImageProps} from "next/image";
import {useAnesliaLanguage} from "@/components/i18n/AnesliaLanguageProvider";
import {getTemplatePreviewSrc} from "@/lib/template-preview-image";

/** Keep image assets in sync with Aneslia's language control, including embedded text. */
export function LocalizedTemplateImage({
 slug,altVi,altEn,...props
}:{slug:string;altVi:string;altEn:string}&Omit<ImageProps,"src"|"alt">){
 const {language}=useAnesliaLanguage();
 return <Image {...props} key={slug+"-"+language} src={getTemplatePreviewSrc(slug,language)}
  alt={language==="en"?altEn:altVi}/>;
}
