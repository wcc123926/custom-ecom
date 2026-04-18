import { CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ProductFormType } from "./schema";
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FormPageGridSecondary } from "@/components/layout/form-page-layout/layout";
import { UseFormReturn } from "react-hook-form";
import { Info, Asterisk, Tag, Percent } from "lucide-react";

type ProductFormRightSideProps = {
  form: UseFormReturn<ProductFormType>
}

export function ProductFormRightSide({ form }: ProductFormRightSideProps) {
  return <FormPageGridSecondary>
    <CardHeader>
      <CardTitle className="flex items-center gap-2">
        <Tag className="w-5 h-5" />
        价格设置
      </CardTitle>
      <CardDescription>
        设置商品的售价和促销价格
      </CardDescription>
    </CardHeader>
    <CardContent className="space-y-4">
      <FormField
        control={form.control}
        name="price"
        render={() => (
          <FormItem>
            <FormLabel className="flex items-center gap-1">
              售价
              <Asterisk className="w-3 h-3 text-destructive" />
            </FormLabel>
            <FormControl>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  ¥
                </span>
                <Input
                  className="pl-8"
                  placeholder="例如：99.00"
                  type="number"
                  step="0.01"
                  min="0.01"
                  {...form.register("price", { valueAsNumber: true })} />
              </div>
            </FormControl>
            <FormDescription>
              商品的实际销售价格，必须大于 0
            </FormDescription>
            <FormMessage />
          </FormItem>
        )} />

      <FormField
        control={form.control}
        name="compare_at_price"
        render={() => (
          <FormItem>
            <FormLabel className="flex items-center gap-1">
              <Percent className="w-4 h-4 text-muted-foreground" />
              划线价
              <span className="text-xs font-normal text-muted-foreground">
                （选填）
              </span>
            </FormLabel>
            <FormControl>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  ¥
                </span>
                <Input
                  className="pl-8"
                  placeholder="例如：199.00"
                  type="number"
                  step="0.01"
                  min="0"
                  {...form.register("compare_at_price", { valueAsNumber: true })} />
              </div>
            </FormControl>
            <FormDescription className="flex items-start gap-1">
              <Info className="w-4 h-4 mt-0.5 shrink-0" />
              <span>
                商品的原价或建议零售价，用于显示促销折扣感。
                设置后，售价会显示为折扣价格。划线价必须大于售价。
              </span>
            </FormDescription>
            <FormMessage />
          </FormItem>
        )} />
    </CardContent>

    <Separator />

    <CardHeader>
      <CardTitle className="flex items-center gap-2">
        库存管理
      </CardTitle>
      <CardDescription>
        设置商品的库存数量和 SKU 编码
      </CardDescription>
    </CardHeader>
    <CardContent className="space-y-4">
      <FormField
        control={form.control}
        name="stock_quantity"
        render={() => (
          <FormItem>
            <FormLabel className="flex items-center gap-1">
              库存数量
              <span className="text-xs font-normal text-muted-foreground">
                （选填）
              </span>
            </FormLabel>
            <FormControl>
              <Input
                placeholder="例如：100"
                type="number"
                min="0"
                step="1"
                {...form.register("stock_quantity", { valueAsNumber: true })} />
            </FormControl>
            <FormDescription>
              商品的可用库存数量，不填则视为无限库存。库存不足时商品将无法购买。
            </FormDescription>
            <FormMessage />
          </FormItem>
        )} />

      <FormField
        control={form.control}
        name="sku_code"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="flex items-center gap-1">
              SKU 编码
              <span className="text-xs font-normal text-muted-foreground">
                （选填）
              </span>
            </FormLabel>
            <FormControl>
              <Input 
                placeholder="例如：TSHIRT-2024-SUM-001" 
                {...field} 
              />
            </FormControl>
            <FormDescription className="flex items-start gap-1">
              <Info className="w-4 h-4 mt-0.5 shrink-0" />
              <span>
                库存单位编码，用于内部管理和库存追踪。
                建议使用有意义的编码格式，如：品牌-年份-季节-序号
              </span>
            </FormDescription>
            <FormMessage />
          </FormItem>
        )} />
    </CardContent>

    <Separator />

    <CardHeader>
      <CardTitle className="flex items-center gap-2">
        商品属性
      </CardTitle>
      <CardDescription>
        设置商品的分类和上架状态
      </CardDescription>
    </CardHeader>
    <CardContent className="space-y-4">
      <FormField
        control={form.control}
        name="category"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="flex items-center gap-1">
              商品分类
              <Asterisk className="w-3 h-3 text-destructive" />
            </FormLabel>
            <FormControl>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="请选择商品分类" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="clothing">服装服饰</SelectItem>
                  <SelectItem value="electronics">电子产品</SelectItem>
                  <SelectItem value="home">家居生活</SelectItem>
                  <SelectItem value="beauty">美妆个护</SelectItem>
                  <SelectItem value="food">食品生鲜</SelectItem>
                  <SelectItem value="sports">运动户外</SelectItem>
                  <SelectItem value="books">图书文具</SelectItem>
                  <SelectItem value="other">其他分类</SelectItem>
                </SelectContent>
              </Select>
            </FormControl>
            <FormDescription>
              选择合适的分类有助于顾客浏览和搜索商品
            </FormDescription>
            <FormMessage />
          </FormItem>
        )} />

      <FormField
        control={form.control}
        name="status"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="flex items-center gap-1">
              商品状态
              <Asterisk className="w-3 h-3 text-destructive" />
            </FormLabel>
            <FormControl>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="请选择商品状态" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="active">上架销售</SelectItem>
                  <SelectItem value="draft">草稿（暂不上架）</SelectItem>
                  <SelectItem value="inactive">下架</SelectItem>
                </SelectContent>
              </Select>
            </FormControl>
            <FormDescription className="flex items-start gap-1">
              <Info className="w-4 h-4 mt-0.5 shrink-0" />
              <span>
                <strong>上架销售</strong>：商品立即在店铺中显示并可购买<br />
                <strong>草稿</strong>：商品仅在后台可见，用于编辑完善<br />
                <strong>下架</strong>：商品暂时从店铺中移除，但保留所有信息
              </span>
            </FormDescription>
            <FormMessage />
          </FormItem>
        )} />
    </CardContent>
  </FormPageGridSecondary>;
}
