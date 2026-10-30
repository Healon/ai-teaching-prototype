"use client";
import { useState } from 'react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Link } from '@/components/ui/Link';
import { TextField } from '@/components/ui/TextField';
import { Textarea } from '@/components/ui/Textarea';
import { DateField } from '@/components/ui/DateField';
import { Select } from '@/components/ui/Select';
import { Checkbox } from '@/components/ui/Checkbox';
import { Radio } from '@/components/ui/Radio';
import { SegmentedChoice } from '@/components/ui/SegmentedChoice';
import { Alert } from '@/components/ui/Alert';
import { Accordion } from '@/components/ui/Accordion';
import { Skeleton } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { ErrorBlock } from '@/components/ui/ErrorBlock';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Dialog } from '@/components/ui/Dialog';
import { Drawer } from '@/components/ui/Drawer';
import { Tabs } from '@/components/ui/Tabs';
import { NavTabs } from '@/components/ui/NavTabs';
import { Menu } from '@/components/ui/Menu';
import { Toast, ToastProvider } from '@/components/ui/Toast';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { PlaceholderTag } from '@/components/ui/PlaceholderTag';
import { showcaseCopy as c } from '@/lib/copy';

export default function ComponentsPage() {
 const [dialog,setDialog]=useState(false),[drawer,setDrawer]=useState(false),[toast,setToast]=useState(false);
 const [choice,setChoice]=useState('a'),[result,setResult]=useState('');
 return <ToastProvider><Container className="space-y-8 py-10"><h1 className="text-2xl font-bold">{c.title}</h1><p>{c.intro}</p>
 <NavTabs label={c.navigation} current="#forms" items={[{href:'#forms',label:c.forms},{href:'#interactive',label:c.interactive}]}/>
 <section className="space-y-4"><SectionTitle>{c.buttons}</SectionTitle><div className="flex flex-wrap gap-3">{(['primary','secondary','ghost'] as const).map(variant=><Button key={variant} variant={variant}>{variant}</Button>)}<Button disabled>{c.disabled}</Button><Button loading>{c.loading}</Button></div><Button fullWidth>{c.fullWidth}</Button><Link href="/dev">{c.back}</Link><Link href="https://example.invalid" external>{c.external}</Link><Badge tone="info">{c.sample}</Badge><PlaceholderTag/></section>
 <section id="forms" className="space-y-4"><SectionTitle>{c.forms}</SectionTitle>{(['default','error','disabled','readonly'] as const).map(state=><div key={state} className="grid gap-4 md:grid-cols-2"><TextField id={`field-${state}`} label={`${c.field} ${state}`} hint={c.hint} error={state==='error'?c.error:undefined} disabled={state==='disabled'} readOnly={state==='readonly'} defaultValue={state==='readonly'?c.sample:undefined}/><Textarea id={`area-${state}`} label={`${c.area} ${state}`} error={state==='error'?c.error:undefined} disabled={state==='disabled'} readOnly={state==='readonly'}/><Select id={`select-${state}`} label={`${c.select} ${state}`} disabled={state==='disabled'} error={state==='error'?c.error:undefined}><option>{c.sample}</option></Select><DateField id={`date-${state}`} label={`${c.date} ${state}`} min="2026-01-01" max="2027-12-31" disabled={state==='disabled'} readOnly={state==='readonly'} error={state==='error'?c.error:undefined}/></div>)}<Checkbox label={c.checkbox}/><Checkbox label={`${c.checkbox} ${c.disabled}`} disabled/><fieldset><legend>{c.radio}</legend><Radio name="sample" label={c.first} defaultChecked/><Radio name="sample" label={c.second}/><Radio name="sample" label={c.disabled} disabled/></fieldset><SegmentedChoice legend={c.segmented} name="segment" value={choice} onChange={setChoice} options={[{value:'a',label:c.first},{value:'b',label:c.second}]}/></section>
 <section id="interactive" className="space-y-4"><SectionTitle>{c.interactive}</SectionTitle><Dialog open={dialog} onOpenChange={setDialog} title={c.dialog} description={c.hint} trigger={<Button>{c.openDialog}</Button>}><Button>{c.first}</Button><TextField id="dialog-field" label={c.field}/></Dialog><Drawer open={drawer} onOpenChange={setDrawer} title={c.drawer} trigger={<Button>{c.openDrawer}</Button>}><p>{c.sample}</p></Drawer><Tabs label={c.tabs} items={[{value:'a',label:c.first,content:c.first},{value:'b',label:c.second,content:c.second},{value:'c',label:c.third,content:c.third}]}/><Menu items={[{label:c.first,onSelect:()=>setResult(c.first)},{label:c.second,onSelect:()=>setResult(c.second)},{label:c.disabled,onSelect:()=>{},disabled:true}]}/><Button onClick={()=>{setResult(c.toast);setToast(true);}}>{c.showToast}</Button><p role="status" data-testid="showcase-result">{result}</p><Toast open={toast} onOpenChange={setToast} title={c.toast}/></section>
 <section className="space-y-4"><SectionTitle>{c.feedback}</SectionTitle>{(['info','success','warning','danger'] as const).map(tone=><Alert key={tone} tone={tone}>{tone}：{c.sample}</Alert>)}<Accordion title={c.accordion}>{c.sample}</Accordion><Accordion title={`${c.accordion} ${c.expanded}`} open>{c.sample}</Accordion><Skeleton/><EmptyState title={c.empty}>{c.hint}</EmptyState><ErrorBlock message={c.error} onRetry={()=>setResult(c.retry)}/><ErrorBlock message={c.error}/><ProgressBar value={3} max={6} label={c.progress}/><SectionTitle as="h3">{c.subheading}</SectionTitle></section>
 </Container></ToastProvider>;
}
