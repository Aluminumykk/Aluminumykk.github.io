import { z, defineCollection } from "astro:content";
const blogSchema = z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.string().optional(),
    heroImage: z.string().optional(),
    badge: z.string().optional(),
    // 对应语言版本的文章路径,如 "/blog/en/hello-world"(双语切换用,可选)
    translation: z.string().optional(),
    tags: z.array(z.string()).refine(items => new Set(items).size === items.length, {
        message: 'tags must be unique',
    }).optional(),
});

export type BlogSchema = z.infer<typeof blogSchema>;

const blogCollection = defineCollection({ schema: blogSchema });
const blogEnCollection = defineCollection({ schema: blogSchema });

export const collections = {
    'blog': blogCollection,
    'blogEn': blogEnCollection,
}