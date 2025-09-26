import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"
import { z } from "zod"

const itemSchema = z.object({
  regNumber: z.string().min(1),
  invNumber: z.string().min(1),
  name: z.string().min(1),
  slug: z.string().min(1),
  categoryId: z.string().min(1),
})

export async function POST(req: Request) {
  const body = await req.json()
  const parsed = itemSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })

  const data = await prisma.collectionItem.create({ data: parsed.data })
  return NextResponse.json(data)
}
