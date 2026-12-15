"use client";
import {useAthenaLanguage} from "@/components/i18n/AthenaLanguageProvider";
import {localizedPackageAmount} from "@/lib/package-merchandising";
export function LocalizedPackageAmount({id,price}:{id:string;price:string}){const {language}=useAthenaLanguage();return <span data-athena-no-translate>{localizedPackageAmount(id,price,language)}</span>}
