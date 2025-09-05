/** biome-ignore-all lint/suspicious/noExplicitAny: silence */
import type { NextRequest } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

type Request = {
  body: {
    email: string;
  };
};

const HTTP_BAD_REQUEST_CODE = 400;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { email } = body as Request["body"];

    const data = await resend.emails.send({
      from: "Usuário <landing_page@diaryfy.app>",
      to: "appdiaryfy@gmail.com",
      subject: "DiaryFy - Novo inscrito na lista de espera",
      replyTo: email,
      text: `Email: ${email}`,
    });

    return Response.json(data);
  } catch (error: any) {
    return Response.json(
      { error },
      {
        status: error?.status || HTTP_BAD_REQUEST_CODE,
      }
    );
  }
}
