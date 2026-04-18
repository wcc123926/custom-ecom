import { Button } from "@/components/ui/button";
import { Loader2, Save, X } from "lucide-react";

type CreateProductPrimaryButtonsProps = {
  isSubmitting?: boolean;
  onCancel?: () => void;
}

export default function CreateProductPrimaryButtons({ 
  isSubmitting = false, 
  onCancel 
}: CreateProductPrimaryButtonsProps) {
  return (
    <div className='flex gap-2'>
      {onCancel && (
        <Button 
          type="button" 
          variant="secondary" 
          onClick={onCancel}
          disabled={isSubmitting}
        >
          <X className="w-4 h-4 mr-2" />
          <span>取消</span>
        </Button>
      )}
      <Button 
        className='space-x-1' 
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            <span>保存中...</span>
          </>
        ) : (
          <>
            <Save className="w-4 h-4 mr-2" />
            <span>创建商品</span>
          </>
        )}
      </Button>
    </div>
  )
}
