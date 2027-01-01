import {useEffect} from 'react'
export function useMeta(title:string,desc:string){useEffect(()=>{
 document.title=`${title} | AsvardONE`
 document.querySelector('meta[name="description"]')?.setAttribute('content',desc)
 window.scrollTo(0,0)},[title,desc])}
