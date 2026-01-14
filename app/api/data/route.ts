import { NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

export async function GET() {
  const filePath = path.join(process.cwd(), 'OctoCodingBench.jsonl')
  const fileContent = fs.readFileSync(filePath, 'utf-8')

  const instances = fileContent.split('\n')
    .filter(line => line.trim())
    .map(line => {
      try {
        return JSON.parse(line)
      } catch {
        return null
      }
    })
    .filter(item => item !== null)

  return NextResponse.json(instances)
}
