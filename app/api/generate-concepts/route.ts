import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();

  const concepts = [
    {
      title: `${body.product} × ${body.platform} 情绪共鸣创意`,
      slogan: `给${body.audience}一点${body.tone}的快乐`,
      description: `围绕「${body.sellingPoints}」，打造一个贴近${body.audience}生活场景的短视频`,
    },
    {
      title: `${body.product} 反转剧情创意`,
      slogan: `${body.tone}反转，强化${body.sellingPoints}`,
      description: `通过出其不意的剧情反转，让用户记住产品卖点`,
    },
  ];

  return NextResponse.json({ concepts });
}