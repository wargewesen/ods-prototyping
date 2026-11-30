import { OdsDialog, OdsDialogSheetPreferredActions } from '@ods/components';
import { removeDialog } from './data';

interface RemoveCouponDialogProps {
  open: boolean;
  onClose: () => void;
  onRemove: () => void;
}

/** Figma: Remove (1:26967) and the S/M variants (1:26970, 1:26971) – ODS Dialog */
export function RemoveCouponDialog({ open, onClose, onRemove }: RemoveCouponDialogProps) {
  return (
    <OdsDialog
      open={open}
      onOpenChange={(next) => { if (!next) onClose(); }}
      headerText={removeDialog.title}
      bodyText={removeDialog.body}
      showContentSlot={false}
      stickyButton
      actionSlot={(
        <OdsDialogSheetPreferredActions
          variant="side-by-side"
          show3rdButton={false}
          buttons={[undefined, { label: removeDialog.cancel, size: 'small', onClick: onClose }, { label: removeDialog.confirm, size: 'small', onClick: onRemove }]}
        />
      )}
    />
  );
}
