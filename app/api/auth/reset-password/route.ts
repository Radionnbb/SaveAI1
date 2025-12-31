import { NextResponse } from 'next/server'
import { resetPassword } from '@/lib/auth/actions'

export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    const result = await resetPassword(formData)

    if (result?.error) {
      return NextResponse.json({ error: result.error }, { status: 400 })
    }

    return NextResponse.json({ 
      success: true, 
      message: result.message 
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'An unexpected error occurred' },
      { status: 500 }
    )
  }
}