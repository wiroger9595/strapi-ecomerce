'use client';

import { Input, Textarea, Field, type FormProps } from './shared';

export function ContactForm({ content, onChange }: FormProps) {
  const set = (key: string, value: unknown) => onChange({ ...content, [key]: value });

  return (
    <div>
      <Field label="標題">
        <Input value={(content.title as string) ?? ''} onChange={v => set('title', v)} placeholder="聯絡我們" />
      </Field>
      <Field label="說明">
        <Textarea value={(content.description as string) ?? ''} onChange={v => set('description', v)} rows={2} />
      </Field>
      <div className="grid grid-cols-2 gap-4">
        <Field label="Email">
          <Input type="email" value={(content.email as string) ?? ''} onChange={v => set('email', v)} />
        </Field>
        <Field label="電話">
          <Input type="tel" value={(content.phone as string) ?? ''} onChange={v => set('phone', v)} />
        </Field>
      </div>
      <Field label="地址">
        <Input value={(content.address as string) ?? ''} onChange={v => set('address', v)} />
      </Field>
      <Field label="Line ID">
        <Input value={(content.lineId as string) ?? ''} onChange={v => set('lineId', v)} />
      </Field>
    </div>
  );
}
