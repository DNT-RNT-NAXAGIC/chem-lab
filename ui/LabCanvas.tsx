'use client';
import {useEffect,useRef} from 'react';
import type {Laboratory,Snapshot} from '../rendering/laboratory';
import {registerLabTools} from './webmcp';
type Props={onReady:(lab:Laboratory)=>void;onSnapshot:(s:Snapshot)=>void;onError:(message:string)=>void};
export default function LabCanvas({onReady,onSnapshot,onError}:Props){const host=useRef<HTMLDivElement>(null);const callbacks=useRef({onReady,onSnapshot,onError});useEffect(()=>{callbacks.current={onReady,onSnapshot,onError};},[onReady,onSnapshot,onError]);useEffect(()=>{let canceled=false;let lab:Laboratory|undefined;let unregister:(()=>void)|undefined;void import('../rendering/laboratory').then(({Laboratory})=>{if(canceled||!host.current)return;try{lab=new Laboratory(host.current,s=>callbacks.current.onSnapshot(s));if(process.env.NODE_ENV==='development')(window as unknown as {__lab:Laboratory}).__lab=lab;unregister=registerLabTools(lab);callbacks.current.onReady(lab);}catch(e){callbacks.current.onError(e instanceof Error?e.message:String(e));}}).catch(e=>callbacks.current.onError(String(e)));return()=>{canceled=true;unregister?.();lab?.dispose();}},[]);return <div className="scene-host" ref={host}/>;}

