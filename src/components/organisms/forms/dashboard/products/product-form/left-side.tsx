import { CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ProductFormType } from "./schema";
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { ImageUploader } from "@/components/organisms/image-uploader";
import { FormPageGridPrimary } from "@/components/layout/form-page-layout/layout";
import { UseFormReturn } from "react-hook-form";
import { Info, Asterisk } from "lucide-react";

type ProductFormLeftSideProps = {
  form: UseFormReturn<ProductFormType>,
  images: File[],
  handleImagesChange: (newImages: File[]) => void
}

export function ProductFormLeftSide({ form, images, handleImagesChange }: ProductFormLeftSideProps) {
  return (
    <FormPageGridPrimary>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          基本信息
          <span className="text-xs font-normal text-muted-foreground">
            （带 <Asterisk className="inline w-3 h-3 text-destructive" /> 为必填项）
          </span>
        </CardTitle>
        <CardDescription>
          填写商品的核心信息，这些将展示在商品详情页的最显眼位置
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-1">
                商品标题
                <Asterisk className="w-3 h-3 text-destructive" />
              </FormLabel>
              <FormControl>
                <Input 
                  placeholder="例如：2024新款夏季纯棉男士休闲圆领T恤" 
                  {...field} 
                  className="text-base"
                />
              </FormControl>
              <FormDescription>
                建议包含品牌、季节、材质、款式等关键词，长度控制在 2-100 个字符
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="slug"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-1">
                URL 别名
                <span className="text-xs font-normal text-muted-foreground">
                  （选填，留空将自动生成）
                </span>
              </FormLabel>
              <FormControl>
                <Input 
                  placeholder="例如：2024-summer-cotton-t-shirt" 
                  {...field} 
                />
              </FormControl>
              <FormDescription className="flex items-start gap-1">
                <Info className="w-4 h-4 mt-0.5 shrink-0" />
                <span>
                  用于商品详情页的 URL，只能包含小写字母、数字和连字符。
                  如不填写，系统将根据商品标题自动生成。
                </span>
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-1">
                商品描述
                <Asterisk className="w-3 h-3 text-destructive" />
              </FormLabel>
              <FormControl>
                <Textarea 
                  className="min-h-40 text-base resize-y" 
                  placeholder="详细描述商品的特点、材质、尺寸、使用方法等信息，帮助顾客全面了解商品..." 
                  {...field} 
                />
              </FormControl>
              <FormDescription>
                建议包含商品特点、材质说明、尺码参考、适用场景等内容，至少 10 个字符
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
      </CardContent>

      <Separator />

      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          商品图片
          <Asterisk className="w-3 h-3 text-destructive" />
        </CardTitle>
        <CardDescription>
          上传商品的主图和细节图，优质的图片能显著提升转化率
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ImageUploader
          images={images}
          onImagesChange={handleImagesChange} />
        <FormDescription className="mt-4">
          <ul className="list-disc list-inside space-y-1 text-sm">
            <li>第一张图片将作为商品主图，显示在商品列表和搜索结果中</li>
            <li>建议上传 1-6 张图片，包含主图、细节图、场景图等</li>
            <li>推荐使用正方形图片（如 800x800 像素），支持 JPG、PNG、WebP 格式</li>
            <li>单张图片大小不超过 5MB</li>
          </ul>
        </FormDescription>
        <FormField
          control={form.control}
          name="images"
          render={() => (
            <FormMessage className="mt-2" />
          )}
        />
      </CardContent>
    </FormPageGridPrimary>
  );
}
