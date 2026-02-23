import axios from "axios";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  const url = id? `https://metaron.popaya.net/api/projects/${id}` : 
  "https://metaron.popaya.net/api/projects";

  const res = await axios.get(url);

  return NextResponse.json(res.data);
}
