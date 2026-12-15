"use client";
import {useAthenaLanguage} from "@/components/i18n/AthenaLanguageProvider";
import {localizedPackageAmount} from "@/lib/package-merchandising";
export function HomeHeroAmount({price}:{price:string}){const {language}=useAthenaLanguage();return <strong data-athena-no-translate>{localizedPackageAmount("starter",price,language)}</strong>}
