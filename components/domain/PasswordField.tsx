'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { TextField, type TextFieldProps } from '@/components/ui/TextField';
import { authCopy } from '@/lib/copy';

export function PasswordField(props: TextFieldProps) {
  const [visible, setVisible] = useState(false);
  return <div className="space-y-2">
    <TextField {...props} type={visible ? 'text' : 'password'} />
    <Button variant="secondary" size="sm" aria-pressed={visible} aria-controls={props.id} data-testid={`${props.id}-toggle`} onClick={() => setVisible(value => !value)}>{visible ? authCopy.common.hidePassword : authCopy.common.showPassword}</Button>
  </div>;
}
