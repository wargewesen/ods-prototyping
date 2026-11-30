import { useId, useState, type FormEvent } from 'react';
import { OdsDialogSheetPreferredActions, OdsSheetImage, OdsTextField } from '@ods/components';
import { applySheet, validCode } from './data';

interface ApplyCouponSheetProps {
  open: boolean;
  /** Prefilled value; a prefilled invalid code starts in the error state */
  draft?: string;
  onClose: () => void;
  onApplied: (code: string) => void;
}

const isValid = (value: string) => value.trim().toUpperCase() === validCode;

/** Figma: Breakpoint L (1:27217) / Breakpoint S - Error case (1:27214) – ODS Sheet with image + ODS Text Field */
export function ApplyCouponSheet({ open, draft = '', onClose, onApplied }: ApplyCouponSheetProps) {
  const formId = useId();
  const [value, setValue] = useState(draft);
  const [error, setError] = useState(draft !== '' && !isValid(draft));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (isValid(value)) onApplied(validCode);
    else setError(true);
  };

  return (
    <OdsSheetImage
      open={open}
      onOpenChange={(next) => { if (!next) onClose(); }}
      imageSrc={applySheet.image}
      headerText={applySheet.title}
      stickyButtons={false}
      contentSlot={(
        <form id={formId} className="vpc-sheet-body" onSubmit={submit} noValidate>
          <OdsTextField
            size="large"
            labelText={applySheet.label}
            showAsterisk
            mode={error ? 'error' : 'standard'}
            supportText={applySheet.invalid}
            value={value}
            onValueChange={(next) => { setValue(next); setError(false); }}
            inputProps={{ name: 'coupon', autoComplete: 'off', required: true }}
          />
        </form>
      )}
      actionSlot={(
        <OdsDialogSheetPreferredActions
          variant="stacked"
          show2ndButton={false}
          show3rdButton={false}
          buttons={[undefined, undefined, { label: applySheet.apply, type: 'submit', form: formId }]}
        />
      )}
    />
  );
}
