"use client";
import { useForm } from "react-hook-form";
import { product_form_schema, ProductFormType } from "./schema";
import { zodResolver } from "@hookform/resolvers/zod"
import { Form } from "@/components/ui/form";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import CreateProductPrimaryButtons from "../../../../../molecules/primary-buttons/creation-primary-buttons/product-create";
import { CheckCircle2, Loader, AlertCircle, XCircle } from "lucide-react";
import { FormPageGridContainer, FormPageHeader, FormPageTitle } from "@/components/layout/form-page-layout/layout";
import { ProductFormLeftSide } from "./left-side";
import { ProductFormRightSide } from "./right-side";
import { useRouter } from "@bprogress/next";

export default function ProductForm() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const form = useForm<ProductFormType>({
    resolver: zodResolver(product_form_schema),
    defaultValues: {
      name: "",
      slug: "",
      description: "",
      price: undefined,
      compare_at_price: undefined,
      category: "",
      stock_quantity: undefined,
      sku_code: "",
      images: [],
      status: ""
    },
    mode: "onBlur"
  })

  const [images, setImages] = useState<File[]>([])
  const handleImagesChange = (newImages: File[]) => {
    setImages(newImages)
    form.setValue("images", newImages, { shouldValidate: true })
  }

  useEffect(() => {
    if (submitError) {
      const timer = setTimeout(() => {
        setSubmitError(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [submitError]);

  const onSubmit = async (data: ProductFormType) => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      toast("正在创建商品...", {
        description: `正在上传 ${data.images.length} 张图片并保存商品信息`,
        icon: <Loader className="size-4 fill-muted-foreground animate-spin" />,
        id: "create-product",
        duration: Infinity
      })

      await new Promise((resolve, reject) => {
        setTimeout(() => {
          if (Math.random() > 0.05) {
            resolve("")
          } else {
            reject(new Error("网络连接超时，请重试"))
          }
        }, 2000)
      })

      toast.success("商品创建成功！", {
        description: `商品「${data.name}」已成功创建，共上传 ${data.images.length} 张图片`,
        id: "create-product",
        icon: <CheckCircle2 className="size-4 fill-emerald-500" />,
        duration: 5000,
        action: {
          label: "查看商品",
          onClick: () => router.push("/products")
        }
      })

      setTimeout(() => {
        router.push("/products")
      }, 1500)

    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : "创建商品时发生未知错误";
      
      setSubmitError(errorMessage);
      
      toast.error("商品创建失败", {
        description: errorMessage,
        id: "create-product",
        icon: <XCircle className="size-4 fill-destructive" />,
        duration: 8000,
        action: {
          label: "重试",
          onClick: () => form.handleSubmit(onSubmit)()
        }
      })
      
      console.error({ error })
    } finally {
      setIsSubmitting(false);
    }
  }

  const handleCancel = () => {
    const hasUnsavedChanges = 
      form.formState.isDirty || 
      images.length > 0;

    if (hasUnsavedChanges) {
      toast.warning("确认离开？", {
        description: "您有未保存的更改，离开后这些更改将丢失。",
        icon: <AlertCircle className="size-4 fill-amber-500" />,
        action: {
          label: "确认离开",
          onClick: () => router.push("/products")
        },
        cancel: {
          label: "继续编辑",
          onClick: () => {}
        },
        duration: 10000
      })
    } else {
      router.push("/products")
    }
  }

  const handleSubmit = form.handleSubmit(
    (data) => { 
      console.log('VALID submit:', data); 
      onSubmit(data); 
    },
    (errors) => { 
      console.log('Validation errors:', { errors });
      
      const errorCount = Object.keys(errors).length;
      toast.error("表单验证失败", {
        description: `发现 ${errorCount} 个错误，请检查并修正后重试。`,
        icon: <AlertCircle className="size-4 fill-destructive" />,
        duration: 5000
      })
      
      const firstErrorField = document.querySelector('[aria-invalid="true"]');
      if (firstErrorField) {
        firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  );

  return (
    <Form {...form}>
      <form onSubmit={handleSubmit}>
        <FormPageHeader>
          <FormPageTitle
            title="新建商品"
            enableBack
            description="填写以下信息创建一个新的商品，带 * 标记的为必填项。" />
          <CreateProductPrimaryButtons 
            isSubmitting={isSubmitting} 
            onCancel={handleCancel}
          />
        </FormPageHeader>
        
        {submitError && (
          <div className="mb-6 p-4 border border-destructive/50 bg-destructive/10 rounded-lg flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-destructive">提交失败</p>
              <p className="text-sm text-destructive/80">{submitError}</p>
            </div>
          </div>
        )}
        
        <FormPageGridContainer>
          <ProductFormLeftSide 
            form={form} 
            handleImagesChange={handleImagesChange} 
            images={images} 
          />
          <ProductFormRightSide form={form} />
        </FormPageGridContainer>
      </form>
    </Form>
  )
}
