import { NextResponse } from "next/server";

export function apiErrorHelper(error: any, statusCode: number = 400) {
  try {
    if (typeof error?.error === "object" && "message" in error.error) {
      return NextResponse.json(error.error, { status: statusCode });
    }
    if (typeof error?.error === "string") {
      return NextResponse.json(
        { message: error.error },
        { status: statusCode }
      );
    }
  } catch {}

  const errorMessage = createApiException("UNKNOWN_ERROR");
  const response = { message: errorMessage.message };

  return NextResponse.json(response, { status: 500 });
}

const API_EXCEPTION_MAP = {
  BAD_REQUEST: "잘못된 요청입니다.",
  NOT_FOUND: "요청한 URL을 찾을 수 없어요.",
  UNAUTHORIZED: "로그인이 필요한 서비스입니다.",
  VALIDATION_ERROR: "요청 데이터가 이상해요.",
  MISSING_PARAMETER: "필수 요청 파라미터가 누락되었어요.",
  OK: "요청 성공",
  FAIL: "처리 중 오류가 발생했습니다.",
  UNKNOWN_ERROR: "정의되지 않은 서버 오류",
} as const;

export const createApiException = (code: keyof typeof API_EXCEPTION_MAP) => ({
  code,
  message: API_EXCEPTION_MAP[code],
});
