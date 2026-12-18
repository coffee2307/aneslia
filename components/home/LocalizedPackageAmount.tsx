"use client";
import {useAnesliaLanguage} from "@/components/i18n/AnesliaLanguageProvider";
import {localizedPackageAmount} from "@/lib/package-merchandising";
export function LocalizedPackageAmount({id,price}:{id:string;price:string}){const {language}=useAnesliaLanguage();return <span data-athena-no-translate>{localizedPackageAmount(id,price,language)}</span>}
