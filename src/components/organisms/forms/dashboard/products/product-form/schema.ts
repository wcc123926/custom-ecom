import z from "zod";

export const product_form_schema = z.object({
  name: z
    .string()
    .min(2, { message: "商品标题至少需要 2 个字符" })
    .max(100, { message: "商品标题不能超过 100 个字符" })
    .trim()
    .refine((val) => val.length > 0, { message: "请输入商品标题" }),
  slug: z
    .string()
    .min(2, { message: "URL 别名至少需要 2 个字符" })
    .max(100, { message: "URL 别名不能超过 100 个字符" })
    .regex(/^[a-z0-9-]+$/, { message: "URL 别名只能包含小写字母、数字和连字符" })
    .trim()
    .optional()
    .or(z.literal("")),
  description: z
    .string()
    .min(10, { message: "商品描述至少需要 10 个字符" })
    .max(1000, { message: "商品描述不能超过 1000 个字符" })
    .trim()
    .refine((val) => val.length > 0, { message: "请输入商品描述" }),
  price: z
    .number({
      message: "价格必须是数字"
    })
    .min(0.01, { message: "价格必须大于 0" })
    .max(99999999.99, { message: "价格不能超过 99,999,999.99" }),
  compare_at_price: z
    .number({
      message: "划线价必须是数字"
    })
    .min(0, { message: "划线价不能为负数" })
    .max(99999999.99, { message: "划线价不能超过 99,999,999.99" })
    .optional()
    .nullable(),
  category: z
    .string()
    .min(1, { message: "请选择商品分类" }),
  stock_quantity: z
    .number({
      message: "库存数量必须是整数"
    })
    .int({ message: "库存数量必须是整数" })
    .min(0, { message: "库存数量不能为负数" })
    .max(999999, { message: "库存数量不能超过 999,999" })
    .optional()
    .nullable(),
  sku_code: z
    .string()
    .max(50, { message: "SKU 编码不能超过 50 个字符" })
    .optional()
    .or(z.literal("")),
  images: z
    .array(z.instanceof(File))
    .min(1, { message: "请至少上传 1 张商品图片" })
    .max(6, { message: "最多只能上传 6 张商品图片" }),
  status: z
    .string()
    .min(1, { message: "请选择商品状态" })
})
.refine((data) => {
  if (data.compare_at_price !== undefined && data.compare_at_price !== null) {
    return data.compare_at_price > data.price;
  }
  return true;
}, {
  message: "划线价必须大于售价",
  path: ["compare_at_price"]
});

export type ProductFormType = z.infer<typeof product_form_schema>
