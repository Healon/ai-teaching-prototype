import React from 'react';
import { expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { TextField } from '@/components/ui/TextField';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Alert } from '@/components/ui/Alert';
it('connects field hint and error with invalid state', () => {
  const html = renderToStaticMarkup(React.createElement(TextField, {id:"field",label:"欄位",hint:"提示",error:"錯誤"}));
  expect(html).toContain('aria-invalid="true"');
  expect(html).toContain('aria-describedby="field-hint field-error"');
  expect(html).toContain('id="field-error"');
});
it('exposes progress and visible fraction', () => {
  const html = renderToStaticMarkup(React.createElement(ProgressBar, {value:3,max:6,label:"進度"}));
  expect(html).toContain('role="progressbar"');
  expect(html).toContain('aria-valuenow="3"');
  expect(html).toContain('3／6');
});
it('announces errors assertively', () => expect(renderToStaticMarkup(React.createElement(Alert, {tone:"danger",children:"錯誤"}))).toContain('role="alert"'));
