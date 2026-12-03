'use client';
import {useCallback, useEffect, useState} from 'react';
import {initialDemoState, readDemoState, saveDemoState} from '../lib/demo';
import {rewardStudy} from '../lib/study';
import type {DemoState} from '../types/demo';

/** Browser-local illustrative state. This is not authentication or an authorization boundary. */
export function useDemoStore() {
  const [state, setState] = useState<DemoState>(initialDemoState);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => {
    const refresh = () => { setState(readDemoState()); setReady(true); };
    refresh();
    window.addEventListener('storage', refresh);
    window.addEventListener('edunest-demo-change', refresh);
    return () => { window.removeEventListener('storage', refresh); window.removeEventListener('edunest-demo-change', refresh); };
  }, []);
  const update = useCallback((change: (previous: DemoState) => DemoState) => {
    try { const previous=readDemoState(); const next = rewardStudy(previous,change(previous)); saveDemoState(next); const messages:string[]=[]; const gained=next.study.xp-previous.study.xp; if(gained) {for(const id of next.study.rewards.filter(id=>!previous.study.rewards.includes(id)))messages.push(`+${id.startsWith("quiz:")?50:id.startsWith("goal:")?20:10} Demo XP${id.startsWith("goal:")?" · Daily goal reached":""}`);} for(const badge of next.study.badges.filter(badge=>!previous.study.badges.includes(badge)))messages.push(`${badge} · Demo badge unlocked`); if(messages.length)window.dispatchEvent(new CustomEvent("edunest-reward",{detail:messages})); setState(next); setError(''); return true; }
    catch { setError('This browser could not save the demo. Check your browser storage settings and try again.'); return false; }
  }, []);
  return {state, ready, error, update};
}
