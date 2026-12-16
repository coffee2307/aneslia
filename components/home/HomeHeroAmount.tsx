"use client";
import {MotionNumber} from "@/components/experience/MotionNumber";
import {useAthenaLanguage} from "@/components/i18n/AthenaLanguageProvider";
import {localizedPackageAmount} from "@/lib/package-merchandising";
export function HomeHeroAmount({price}:{price:string}){const {language}=useAthenaLanguage();return <strong data-athena-no-translate><MotionNumber value={localizedPackageAmount("starter",price,language)}/></strong>}
