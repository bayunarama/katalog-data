import { useEffect } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { TInventoryAsset, TInventoryStatus, TInventoryCategory } from '@/types/inventory'
import { ALL_STATUSES, ALL_CATEGORIES } from '../inventory.config'

const schema = yup.object({
  name: yup.string().required('Asset name is required').min(3, 'Minimum 3 characters'),
  category: yup.mixed<TInventoryCategory>().oneOf(ALL_CATEGORIES).required('Category is required'),
  storageSize: yup
    .number()
    .typeError('Must be a number')
    .required('Storage size is required')
    .min(0.1, 'Minimum 0.1 GB'),
  status: yup.mixed<TInventoryStatus>().oneOf(ALL_STATUSES).required('Status is required'),
})

type FormValues = yup.InferType<typeof schema>

interface AddAssetModalProps {
  open: boolean
  onClose: () => void
  onAdd: (asset: TInventoryAsset) => void
}

export function AddAssetModal({ open, onClose, onAdd }: AddAssetModalProps) {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: yupResolver(schema),
    defaultValues: {
      name: '',
      category: 'Architecture',
      storageSize: undefined,
      status: 'In Progress',
    },
  })

  useEffect(() => {
    if (!open) reset()
  }, [open, reset])

  const onSubmit = (data: FormValues) => {
    const newAsset: TInventoryAsset = {
      id: `AST-${String(Date.now()).slice(-4)}`,
      name: data.name,
      category: data.category as TInventoryCategory,
      storageSize: data.storageSize,
      status: data.status as TInventoryStatus,
      tags: [],
    }
    onAdd(newAsset)
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-card border border-border-primary max-w-lg p-0 gap-0">
        {/* Header */}
        <DialogHeader className="flex flex-row items-center gap-3 px-5 py-3.5 border-b border-border-primary">
          <div className="flex size-10 items-center justify-center rounded-md border border-border-primary bg-background-secondary shrink-0">
            <i className="ph ph-note-pencil text-sm text-font-secondary" />
          </div>
          <div className="flex flex-col gap-0.5">
            <DialogTitle className="font-semibold text-font-primary leading-tight">Add New Asset</DialogTitle>
            <p className="text-label-sm text-font-secondary">Register a new asset to the inventory</p>
          </div>
        </DialogHeader>

        {/* Body */}
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col">
          <div className="flex flex-col gap-5 px-6 py-6">
            {/* Asset Name */}
            <div className="flex flex-col gap-2">
              <label className="text-label-md font-medium text-font-primary">
                Asset Name <span className="text-error">*</span>
              </label>
              <Input
                {...register('name')}
                placeholder="Enter asset name"
                className="h-11 bg-background-secondary border-border-primary text-font-primary placeholder:text-font-placeholder focus:border-primary data-[invalid=true]:border-error"
                data-invalid={!!errors.name}
              />
              {errors.name && (
                <p className="text-label-sm text-error">{errors.name.message}</p>
              )}
            </div>

            {/* Category */}
            <div className="flex flex-col gap-2">
              <label className="text-label-md font-medium text-font-primary">
                Category <span className="text-error">*</span>
              </label>
              <Controller
                name="category"
                control={control}
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="h-11 bg-background-secondary border-border-primary text-font-primary data-[invalid=true]:border-error" data-invalid={!!errors.category}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-border-primary">
                      {ALL_CATEGORIES.map(c => (
                        <SelectItem key={c} value={c} className="text-font-primary hover:bg-muted">{c}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.category && (
                <p className="text-label-sm text-error">{errors.category.message}</p>
              )}
            </div>

            {/* Storage Size */}
            <div className="flex flex-col gap-2">
              <label className="text-label-md font-medium text-font-primary">
                Storage Size (GB) <span className="text-error">*</span>
              </label>
              <Input
                {...register('storageSize')}
                type="number"
                step="0.1"
                min="0"
                placeholder="e.g. 2.5"
                className="h-11 bg-background-secondary border-border-primary text-font-primary placeholder:text-font-placeholder focus:border-primary data-[invalid=true]:border-error"
                data-invalid={!!errors.storageSize}
              />
              {errors.storageSize && (
                <p className="text-label-sm text-error">{errors.storageSize.message}</p>
              )}
            </div>

            {/* Status */}
            <div className="flex flex-col gap-2">
              <label className="text-label-md font-medium text-font-primary">
                Status <span className="text-error">*</span>
              </label>
              <Controller
                name="status"
                control={control}
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="h-11 bg-background-secondary border-border-primary text-font-primary data-[invalid=true]:border-error" data-invalid={!!errors.status}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-border-primary">
                      {ALL_STATUSES.map(s => (
                        <SelectItem key={s} value={s} className="text-font-primary hover:bg-muted">{s}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.status && (
                <p className="text-label-sm text-error">{errors.status.message}</p>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 px-6 py-4 border-t border-border-primary">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="default" disabled={isSubmitting}>
              Add Asset
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
