"use client";
import {MotionNumber} from "@/components/experience/MotionNumber";
import {useAnesliaLanguage} from "@/components/i18n/AnesliaLanguageProvider";
import {localizedPackageAmount} from "@/lib/package-merchandising";
export function HomeHeroAmount({price}:{price:string}){const {language}=useAnesliaLanguage();return <strong data-athena-no-translate><MotionNumber value={localizedPackageAmount("starter",price,language)}/></strong>}
