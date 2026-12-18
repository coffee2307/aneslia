"use client";
import type {ImageProps} from "next/image";
import {PreviewImage} from "./PreviewImage";
import {useAnesliaLanguage} from "@/components/i18n/AnesliaLanguageProvider";
import {getTemplatePreviewSrc} from "@/lib/template-preview-image";

/** Keep image assets in sync with Aneslia's language control, including embedded text. */
export function LocalizedTemplateImage({
 slug,altVi,altEn,...props
}:{slug:string;altVi:string;altEn:string}&Omit<ImageProps,"src"|"alt">){
 const {language}=useAnesliaLanguage();
 return <PreviewImage {...props} key={slug+"-"+language} src={getTemplatePreviewSrc(slug,language)} fallbackSrc={"/template-previews/"+slug+".jpg"}
  alt={language==="en"?altEn:altVi}/>;
}
